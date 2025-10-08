// Test script for like and comment features
// Using Node.js built-in fetch (Node 18+)

const BASE_URL = 'http://localhost:3002/api';

// Test credentials (you'll need to replace with actual user credentials)
const testUser = {
    email: 'test@example.com',
    password: 'password123'
};

let authToken = '';
let testBoardId = '';

async function runTests() {
    console.log('🚀 Starting Like & Comment API Tests...\n');
    
    try {
        // 1. Login to get auth token
        console.log('1. Logging in...');
        const loginResponse = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testUser)
        });
        
        if (!loginResponse.ok) {
            console.log('❌ Login failed. Creating test user first...');
            // Try to register first
            const registerResponse = await fetch(`${BASE_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: 'Test User',
                    email: testUser.email,
                    password: testUser.password
                })
            });
            
            if (registerResponse.ok) {
                console.log('✅ Test user created');
                // Try login again
                const loginResponse2 = await fetch(`${BASE_URL}/auth/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(testUser)
                });
                
                if (loginResponse2.ok) {
                    const loginData = await loginResponse2.json();
                    authToken = loginData.token;
                    console.log('✅ Login successful');
                } else {
                    throw new Error('Login failed after registration');
                }
            } else {
                throw new Error('Registration failed');
            }
        } else {
            const loginData = await loginResponse.json();
            authToken = loginData.token;
            console.log('✅ Login successful');
        }
        
        // 2. Create a test board or get existing boards
        console.log('\\n2. Creating/Getting test board...');
        const boardsResponse = await fetch(`${BASE_URL}/boards`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        
        if (boardsResponse.ok) {
            const boardsData = await boardsResponse.json();
            if (boardsData.boards && boardsData.boards.length > 0) {
                testBoardId = boardsData.boards[0]._id;
                console.log(`✅ Using existing board: ${testBoardId}`);
            } else {
                // Create a test board
                const createBoardResponse = await fetch(`${BASE_URL}/boards`, {
                    method: 'POST',
                    headers: { 
                        'Authorization': `Bearer ${authToken}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        title: 'Test Board for Like/Comment',
                        description: 'Testing board interactions'
                    })
                });
                
                if (createBoardResponse.ok) {
                    const boardData = await createBoardResponse.json();
                    testBoardId = boardData.board._id;
                    console.log(`✅ Created test board: ${testBoardId}`);
                } else {
                    throw new Error('Failed to create test board');
                }
            }
        }
        
        // 3. Test liking the board
        console.log('\\n3. Testing board like...');
        const likeResponse = await fetch(`${BASE_URL}/boards/${testBoardId}/like`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        
        if (likeResponse.ok) {
            const likeData = await likeResponse.json();
            console.log(`✅ Board liked successfully! Likes count: ${likeData.likesCount}`);
        } else {
            const errorData = await likeResponse.json();
            console.log(`❌ Like failed: ${errorData.message}`);
        }
        
        // 4. Test adding a comment
        console.log('\\n4. Testing comment addition...');
        const commentResponse = await fetch(`${BASE_URL}/boards/${testBoardId}/comments`, {
            method: 'POST',
            headers: { 
                'Authorization': `Bearer ${authToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                text: 'This is a test comment from the API test script!'
            })
        });
        
        if (commentResponse.ok) {
            const commentData = await commentResponse.json();
            console.log(`✅ Comment added successfully! Comment ID: ${commentData.comment._id}`);
            
            // Test deleting the comment
            console.log('\\n5. Testing comment deletion...');
            const deleteCommentResponse = await fetch(`${BASE_URL}/boards/${testBoardId}/comments/${commentData.comment._id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${authToken}` }
            });
            
            if (deleteCommentResponse.ok) {
                console.log('✅ Comment deleted successfully!');
            } else {
                const errorData = await deleteCommentResponse.json();
                console.log(`❌ Comment deletion failed: ${errorData.message}`);
            }
        } else {
            const errorData = await commentResponse.json();
            console.log(`❌ Comment failed: ${errorData.message}`);
        }
        
        // 6. Test unliking the board
        console.log('\\n6. Testing board unlike...');
        const unlikeResponse = await fetch(`${BASE_URL}/boards/${testBoardId}/like`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        
        if (unlikeResponse.ok) {
            const unlikeData = await unlikeResponse.json();
            console.log(`✅ Board unliked successfully! Likes count: ${unlikeData.likesCount}`);
        } else {
            const errorData = await unlikeResponse.json();
            console.log(`❌ Unlike failed: ${errorData.message}`);
        }
        
        console.log('\\n🎉 All tests completed!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
}

// Run the tests
runTests();
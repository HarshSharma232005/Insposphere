// Simple comment deletion test
async function testCommentDeletion() {
    const BASE_URL = 'http://localhost:3002/api';
    
    // Login first
    const loginResponse = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: 'test@example.com',
            password: 'password123'
        })
    });
    
    const loginData = await loginResponse.json();
    const token = loginData.token;
    
    // Get boards
    const boardsResponse = await fetch(`${BASE_URL}/boards`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const boardsData = await boardsResponse.json();
    const boardId = boardsData.boards[0]._id;
    
    console.log('Board ID:', boardId);
    
    // Add a comment
    const commentResponse = await fetch(`${BASE_URL}/boards/${boardId}/comments`, {
        method: 'POST',
        headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: 'Test comment for deletion' })
    });
    
    const commentData = await commentResponse.json();
    console.log('Comment created:', commentData);
    
    if (commentData.success) {
        const commentId = commentData.comment._id;
        console.log('Attempting to delete comment:', commentId);
        
        // Delete the comment
        const deleteResponse = await fetch(`${BASE_URL}/boards/${boardId}/comments/${commentId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const deleteData = await deleteResponse.json();
        console.log('Delete response:', deleteData);
        console.log('Delete status:', deleteResponse.status);
    }
}

testCommentDeletion().catch(console.error);
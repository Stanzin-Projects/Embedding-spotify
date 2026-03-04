async function fetchWebApi(endpoint, method, body) {
    const res = await fetch(`https://api.spotify.com/v1/${endpoint}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        method,
        body: body ? JSON.stringify(body) : undefined
    });
    if (!res.ok) {
        throw new Error(`HTTP status ${res.status}`);
    }
    return await res.json();
}

async function createPlaylist(tracksUri) {
    try {
        const { id: user_id } = await fetchWebApi('me', 'GET');

        const playlist = await fetchWebApi(
            `users/${user_id}/playlists`, 
            'POST', 
            {
                name: "My top tracks playlist",
                description: "Playlist created by the tutorial on developer.spotify.com",
                public: false
            }
        );

        await fetchWebApi(
            `playlists/${playlist.id}/tracks`,
            'POST',
            { uris: tracksUri }
        );

        return playlist;
    } catch (error) {
        console.error('Error creating playlist:', error);
        throw error;
    }
}

// Use with async/await in an async context
try {
    const createdPlaylist = await createPlaylist(tracksUri);
    console.log(createdPlaylist.name, createdPlaylist.id);
} catch (error) {
    console.error('Failed to create playlist:', error);
}

// This file manages the functionality of the dashboard. It may include features such as fetching and displaying library resources, user interactions, and any dynamic content updates.

document.addEventListener('DOMContentLoaded', () => {
    const userInfoDiv = document.getElementById('user-info');
    const resourcesDiv = document.getElementById('resources');

    // Fetch user information (mocked for this example)
    const user = {
        name: 'John Doe',
        email: 'john.doe@chinmayavvdelhi.ac.in'
    };

    // Display user information
    userInfoDiv.innerHTML = `<h2>Welcome, ${user.name}</h2><p>Email: ${user.email}</p>`;

    // Fetch and display library resources (mocked for this example)
    const resources = [
        { title: 'Introduction to JavaScript', author: 'Jane Smith' },
        { title: 'Learning Python', author: 'John Appleseed' },
        { title: 'Web Development Basics', author: 'Alice Johnson' }
    ];

    resources.forEach(resource => {
        const resourceElement = document.createElement('div');
        resourceElement.classList.add('resource');
        resourceElement.innerHTML = `<h3>${resource.title}</h3><p>Author: ${resource.author}</p>`;
        resourcesDiv.appendChild(resourceElement);
    });
});
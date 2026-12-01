// Callback
const https = require("https");

function getDataCallback(url, callback) {
    https.get(url, (response) => {
        let data = "";

        response.on("data", (chunk) => {
            data += chunk;
        });

        response.on("end", () => {
            callback(null, JSON.parse(data));
        });

    }).on("error", (error) => {
        callback(error);
    });
}


function getPosts() {
    getDataCallback(
        "https://jsonplaceholder.typicode.com/posts",
        (error, posts) => {
            if (error) {
                console.error(error);
                return;
            }

            const sortedPosts = posts.sort(
                (a, b) => b.title.length - a.title.length
            );

            console.log(sortedPosts);
        }
    );
}

function getComments() {
    getDataCallback(
        "https://jsonplaceholder.typicode.com/comments",
        (error, comments) => {
            if (error) {
                console.error(error);
                return;
            }

            const sortedComments = comments.sort(
                (a, b) => a.name.localeCompare(b.name)
            );

            console.log(sortedComments);
        }
    );
}

//getPosts();
//getComments();


// Promise

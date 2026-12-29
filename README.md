# absorbguo.github.io
my personal website

## Blog comments

Each article loads `blog/comments.css` and `blog/comments.js` and places the
`#comments` section after its article body. Copy that section and the two asset
references when adding a post. Give `data-discussion` a unique, permanent value
such as `blog/example-post`. Keep the value if the post moves to another URL.

The shared script uses giscus and stores the threads in this repository's GitHub
Discussions. Its repository and category IDs come from the giscus configuration
form after the GitHub App is installed and Discussions is enabled.

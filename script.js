/*
   This JavaScript file adds simple interactivity to the website.
   It uses buttons to show or hide text messages.
*/

// Wait until the HTML content is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    // Get references to the elements we need by their IDs
    const showGenreBtn = document.getElementById("showGenreBtn");
    const genreText = document.getElementById("genreText");

    const showEnglishBtn = document.getElementById("showEnglishBtn");
    const englishText = document.getElementById("englishText");

    // These variables remember if the messages are currently visible or not
    let isGenreShown = false;
    let isEnglishShown = false;

    /*
       When the "Show My Favorite Genre" button is clicked,
       we change the text below the button.
    */
    showGenreBtn.addEventListener("click", function () {
        if (!isGenreShown) {
            // Show the favorite genre
            genreText.textContent = "My favorite genre is Comedy. I also enjoy Sci-Fi and animated movies.";
            // Change the button text
            showGenreBtn.textContent = "Hide My Favorite Genre";
            // Remember that the genre is now shown
            isGenreShown = true;
        } else {
            // Go back to the original message
            genreText.textContent = "Click the button to see my favorite genre of movies and TV series.";
            showGenreBtn.textContent = "Show My Favorite Genre";
            isGenreShown = false;
        }
    });

    /*
       When the "Show English Learning Message" button is clicked,
       we show or hide a short explanation about learning English.
    */
    showEnglishBtn.addEventListener("click", function () {
        if (!isEnglishShown) {
            // Show how movies help with English
            englishText.textContent =
                "Watching movies and TV series in English with subtitles helps me learn new words, " +
                "improve my listening skills, and understand everyday expressions in a fun way.";
            // Change the button text
            showEnglishBtn.textContent = "Hide English Learning Message";
            // Remember that the message is now shown
            isEnglishShown = true;
        } else {
            // Go back to the original message
            englishText.textContent = "Click the button to read how watching movies and TV series helps my English.";
            showEnglishBtn.textContent = "Show English Learning Message";
            isEnglishShown = false;
        }
    });
});
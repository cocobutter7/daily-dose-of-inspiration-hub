
/* =====================================================
   DAILY DOSE OF INSPIRATION HUB
   Main JavaScript
   Brand: Steve Tanyi
===================================================== */


/* =====================================================
   1. WEBSITE SETTINGS
===================================================== */

// Replace this with your father's actual Facebook page URL.
const FACEBOOK_PAGE_URL = "";


/* =====================================================
   2. COPYRIGHT YEAR
===================================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =====================================================
   3. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

function closeMenu() {
    if (!menuToggle || !navigation) return;

    navigation.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
}

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close the menu after selecting a navigation link.
    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });

    // Close the menu when Escape is pressed.
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    // Close the menu when clicking outside it.
    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navigation.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMenu();
        }

    });

    // Reset mobile navigation when returning to desktop.
    window.addEventListener("resize", function () {

        if (window.innerWidth > 760) {
            closeMenu();
        }

    });

}


/* =====================================================
   4. DAILY QUOTE SHARING
===================================================== */

const shareQuoteButton = document.getElementById("shareQuote");
const dailyQuote = document.getElementById("dailyQuote");
const quoteAuthor = document.getElementById("quoteAuthor");

if (shareQuoteButton && dailyQuote && quoteAuthor) {

    shareQuoteButton.addEventListener("click", async function () {

        const quoteText =
            `"${dailyQuote.textContent.trim()}"\n\n${quoteAuthor.textContent.trim()}\n\nDaily Dose of Inspiration Hub`;

        try {

            if (navigator.share) {

                await navigator.share({
                    title: "Daily Dose of Inspiration",
                    text: quoteText
                });

            } else if (navigator.clipboard && window.isSecureContext) {

                await navigator.clipboard.writeText(quoteText);

                shareQuoteButton.textContent = "✓ Copied to clipboard!";

                setTimeout(function () {
                    shareQuoteButton.textContent = "↗ Share this inspiration";
                }, 2500);

            } else {

                window.prompt("Copy this inspirational quote:", quoteText);

            }

        } catch (error) {

            if (error.name !== "AbortError") {
                console.error("Quote sharing failed:", error);
                alert("We couldn't share the quote. Please try again.");
            }

        }

    });

}


/* =====================================================
   5. FACEBOOK INTEGRATION
===================================================== */

const facebookLink = document.getElementById("facebookLink");

if (facebookLink) {

    if (FACEBOOK_PAGE_URL.trim()) {

        facebookLink.href = FACEBOOK_PAGE_URL;

    } else {

        facebookLink.href = "#contact";

        facebookLink.addEventListener("click", function (event) {

            event.preventDefault();

            alert(
                "The Facebook page link has not been configured yet."
            );

        });

    }

}


/* =====================================================
   6. CONSOLE BRANDING
===================================================== */

console.info(
    "Daily Dose of Inspiration Hub | Steve Tanyi"
);

console.info(
    "Inspiration • Wisdom • Growth"
);

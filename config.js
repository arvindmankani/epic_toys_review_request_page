/* =========================================================================
   EPIC TOYS — REVIEW PAGE SETTINGS
   -------------------------------------------------------------------------
   This is the ONLY file you need to edit. Change the values between the
   quotes. Don't touch anything else. Save the file and re-upload it.
   ========================================================================= */

const CONFIG = {

  /* Your store name — shown on the page. */
  BUSINESS_NAME: "Epic Toys",

  /* --------------------------------------------------------------------
     GOOGLE REVIEW LINK
     This is already set to YOUR store (Epic Toys, MG Road, Indore).
     It opens the "write a review" box for your Google listing.
     You normally won't need to change this.
     -------------------------------------------------------------------- */
  GOOGLE_REVIEW_URL: "https://search.google.com/local/writereview?placeid=ChIJQbV_OAn9YjkRO0y1NGE_sSY",

  /* Ratings of THIS number or higher go to Google. Below it stays private. */
  GOOGLE_THRESHOLD: 4,

  /* --------------------------------------------------------------------
     WHERE YOUR FEEDBACK IS SENT (the "logging")
     Every rating and every written comment is recorded so you can read it.
     Pick ONE of the two options below.

     OPTION A — Email (easiest, recommended):
       1. Go to https://web3forms.com  ->  "Create your Access Key"
       2. Enter the email where you want feedback delivered.
       3. Copy the key they email you and paste it below.
       Every submission then lands in your inbox + their free dashboard.

     OPTION B — Your own webhook (n8n / Google Sheets / Apps Script):
       If you'd rather log straight into a Google Sheet, paste your
       webhook URL into CUSTOM_WEBHOOK_URL below and leave the key empty.
       The page sends a JSON POST with all the fields.
     -------------------------------------------------------------------- */
  WEB3FORMS_ACCESS_KEY: "",
  CUSTOM_WEBHOOK_URL: "https://hook.us1.make.com/9m8kriug3g8p95pz861ljy2fw2zjeire",   // leave empty unless using Option B

  /* --------------------------------------------------------------------
     REVIEW ROUTING BEHAVIOUR
       true  = only 4★ and up are sent to Google; lower stays private.
               (This is what you asked for.)
       false = everyone can post to Google, but you still capture their
               private note first. This is the version Google's own
               review policy prefers — see the README note.
     -------------------------------------------------------------------- */
  GATE_REVIEWS: true,

  /* Instagram handle shown in the footer (without the @). */
  INSTAGRAM_HANDLE: "epictoys_india",
  INSTAGRAM_URL: "https://instagram.com/epictoys_india"
};

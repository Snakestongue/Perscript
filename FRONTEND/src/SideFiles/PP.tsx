
import { useEffect } from "react";
import Footer from "../components/Footer.js";

function PP() {
  useEffect(() => {
    document.title = "Perscript | Privacy Policy";
  }, []);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <div className="site-page">
      <main id="main-content" className="legal-page">
        <header className="page-intro">
          <h1>A short and simple policy.</h1>
          <p>
            We collect a limited amount of information to operate the practice
            site, manage user accounts, understand how it is being used, and
            improve its exercises, tutorials, and usability.
          </p>
          <p><strong>Last updated: December 9, 2026</strong></p>
        </header>

        <div className="legal-sections">
          <section>
            <h2>Information we collect</h2>
            <ul>
              <li>
                Your FRC team number, which is used to associate your account
                with a team and estimate how many unique FRC teams use
                Perscript.
              </li>
              <li>
                Account information, including your email address, username,
                and account identifiers associated with your login.
              </li>
              <li>
                Account-related information, such as completed exercises,
                saved code, and other progress associated with your account.
              </li>
              <li>
                Suggestions or feedback you choose to send through the
                suggestion form.
              </li>
              <li>
                Website usage information collected through Google Analytics 4,
                such as device type, browser type, pages visited, interaction
                patterns, and approximate geographic location.
              </li>
            </ul>
          </section>

          <section>
            <h2>How we use information</h2>
            <ul>
              <li>To manage user accounts and provide login functionality.</li>
              <li>
                To associate users with their FRC teams and estimate how
                many unique teams use Perscript.
              </li>
              <li>
                To save and retrieve exercise progress and saved code.
              </li>
              <li>To understand general website usage and engagement.</li>
              <li>To improve exercises, tutorials, and site usability.</li>
              <li>To review suggestions and feedback.</li>
              <li>
                To monitor and improve the performance and functionality
                of the site.
              </li>
            </ul>
          </section>

          <section>
            <h2>Account authentication</h2>
            <ul>
              <li>
                Perscript uses Clerk to provide authentication and manage
                the login system.
              </li>
              <li>
                Clerk handles authentication-related information and
                processes involved in signing in and managing your account.
              </li>
              <li>
                Perscript uses Prisma to interact with its SQL database,
                where account records and application-related information
                are stored.
              </li>
              <li>
                Account records may contain information such as your Clerk
                account identifier, username, email address, team number,
                exercise completions, and saved code.
              </li>
              <li>
                Authentication is handled through Clerk rather than
                Perscript independently managing user passwords.
              </li>
            </ul>
          </section>

          <section>
            <h2>Aggregate statistics</h2>
            <p>We may share statistics about Perscript's usage.</p>
            <p>Examples include:</p>
            <ul>
              <li>The approximate number of users who have used Perscript.</li>
              <li>The approximate number of unique FRC teams using Perscript.</li>
              <li>Usage during a particular time period.</li>
              <li>General geographic information about where users access the site.</li>
              <li>General usage or engagement trends.</li>
              <li>General traffic source or referral source.</li>
            </ul>
          </section>

          <section>
            <h2>Google Analytics</h2>
            <ul>
              <li>
                Perscript uses Google Analytics 4 (GA4), a web analytics
                service provided by Google, to understand how visitors use the
                site.
              </li>
              <li>
                Google Analytics may collect information about your device,
                browser, pages visited, interactions with the site, and
                approximate geographic location.
              </li>
              <li>
                The FRC team number and account credentials collected by
                Perscript are not intentionally provided to Google Analytics.
              </li>
              <li>
                Google processes Analytics information according to its
                own privacy practices.
              </li>
            </ul>
          </section>

          <section>
            <h2>Data storage</h2>
            <ul>
              <li>
                Team numbers and account-related application data are stored
                in Perscript's SQL database, which is accessed through Prisma.
              </li>
              <li>
                Account information is associated with Clerk identifiers
                to connect authentication with Perscript user records.
              </li>
              <li>
                Authentication information is managed by Clerk.
              </li>
              <li>
                Exercise completions and saved code may be stored in the
                database to preserve progress between visits.
              </li>
              <li>
                Suggestions and feedback may be stored on the site's servers.
              </li>
            </ul>
          </section>

          <section>
            <h2>Third-party services</h2>
            <p>
              Perscript relies on third-party services to provide certain
              functionality:
            </p>
            <ul>
              <li>
                <strong>Clerk:</strong> Authentication and account login
                management.
              </li>
              <li>
                <strong>Google Analytics 4:</strong> Website usage analytics
                and engagement statistics.
              </li>
            </ul>
            <p>
              These services may process information according to their
              respective privacy policies and practices.
            </p>
          </section>

          <section>
            <h2>Information we do not sell</h2>
            <p>
              We <b>do not</b> sell FRC team numbers, account information,
              saved code, exercise progress, suggestions, feedback, or
              other information collected directly through Perscript.
            </p>
          </section>

          <section>
            <h2>Changes to this policy</h2>
            <p>
              We may update this Privacy Policy if Perscript's features or
              data practices change. When we make changes, we will update the
              "Last updated" date at the top of this page.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default PP;
function ShiftView() {
  return (
    <main>
      <section id="shiftview-case-study" className="section case-study">
        <p className="section-label">Project Case Study</p>

        <h2>ShiftView</h2>

        <div className="case-study-intro">
          <div className="case-study-copy">
            <h3>Staff scheduling for a multi-branch public library</h3>

            <p>
              ShiftView is a full-stack staff scheduling application I built to
              replace the commercial scheduling tool used by a multi-branch
              public library system. It manages schedules for 40–50 staff
              across several branches, with separate experiences for managers
              and staff.
            </p>

            <p>
              Managers build weekly schedules, assign desk and program tasks,
              track time off, and publish finished weeks. Staff sign in to see
              their own published shifts and their branch's schedule. The
              application runs in production on Render with a Neon PostgreSQL
              database.
            </p>

            <p>
              Because the application holds real staff schedules and contact
              details, the live system and source code are private.
            </p>
          </div>

          <div className="case-study-media-column">
            <figure className="case-study-image-container">
              <img
                src="/images/shiftview.png"
                alt="ShiftView Where Staff Work report with desk share and task breakdown"
                className="case-study-image"
              />

              <figcaption>
                The Where Staff Work report, which breaks published hours
                down by task to show desk share and how staff time is spent
                across branches.
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="case-study-details">
          <article>
            <h3>The Problem</h3>

            <p>
              Scheduling staff across several library branches means tracking
              who works where, who covers each service desk, who runs
              programs, and who is off. The existing tool handled shifts but
              offered little insight into desk coverage or how staff time was
              actually spent.
            </p>
          </article>

          <article>
            <h3>The Solution</h3>

            <p>
              I built a scheduler shaped around how the library actually
              works: shifts broken into desk, program, and other tasks, a
              draft-and-publish workflow, and reports that show desk share,
              coverage, and where staff spend their time.
            </p>
          </article>

          <article>
            <h3>What I Built</h3>

            <p>
              A FastAPI and PostgreSQL backend with role-based access, a React
              and TypeScript frontend, a data importer for moving off the old
              system, Alembic migrations, automated tests and CI, Docker
              deployment, and nightly verified database backups.
            </p>
          </article>
        </div>

        <div className="architecture">
          <h3>System Architecture</h3>

          <div className="architecture-flow">
            <span>React Interface</span>
            <span>FastAPI Backend</span>
            <span>SQLAlchemy + Alembic</span>
            <span>Neon PostgreSQL</span>
            <span>Render (Docker)</span>
          </div>
        </div>

        <section className="sortview-engineering">
          <p className="section-label">Engineering and Implementation</p>
          <h3>Beyond the Schedule Grid</h3>

          <div className="case-study-details sortview-engineering-grid">
            <article>
              <h3>Scheduling Workflow</h3>
              <p>
                Weekly grids per branch, open (unassigned) shifts, recurring
                shift series, reusable templates, copy-week, and a
                draft-and-publish model so staff only see finished schedules.
                Weekly hours are totaled across branches, with overtime
                flagged.
              </p>
            </article>

            <article>
              <h3>Roles and Privacy</h3>
              <p>
                Two sign-in tiers with JWT authentication. Manager-only
                endpoints are enforced on the server, staff never see drafts
                or colleagues' contact details, and time off shows that
                someone is out without revealing the reason.
              </p>
            </article>

            <article>
              <h3>Operational Reporting</h3>
              <p>
                Reports for desk share, desk coverage, hours by task, programs,
                and where staff work, built on published shifts and
                visualized with reusable chart components, aligned to the
                library's two-week pay periods.
              </p>
            </article>

            <article>
              <h3>Change Tracking</h3>
              <p>
                Changes to published shifts are recorded in a schedule
                history, and affected staff are notified when their shifts
                are changed, reassigned, or cancelled.
              </p>
            </article>

            <article>
              <h3>Migration from the Old System</h3>
              <p>
                A CSV, Excel, and pasted-text importer that guesses column
                mappings, matches existing staff and branches, creates new
                shift types, and skips duplicates so re-imports are safe.
              </p>
            </article>

            <article>
              <h3>Testing, Delivery, and Backups</h3>
              <p>
                End-to-end API tests run in GitHub Actions against SQLite and
                PostgreSQL, alongside the frontend and Docker builds. Render
                deploys only after checks pass, and a nightly workflow backs
                up the database, test-restores it, and encrypts the copy.
              </p>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}

export default ShiftView;

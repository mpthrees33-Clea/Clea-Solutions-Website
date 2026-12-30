import Image from "next/image";
import Link from "next/link";
import StartForm from "@/components/StartForm";
import c from "@/components/case.module.css";
import Hub from "@/components/hub/Hub";
import { hubFonts } from "@/components/hub/fonts";
import { DayProvider } from "@/components/hub/store";
import { Bar, FourPhones, Hours, MakeItHers, Panel, PhonePanel, Recap, Team, Tree, Yours } from "@/components/hub/story";
import s from "@/components/hub/story.module.css";
import { Brochure, Calendar, CarNote, Deck, Jobs, Month, Route, Samples, Sent } from "@/components/hub/views";
import { PILOT_LENGTH, PILOT_PRICE, PILOT_STEPS, QUESTIONS } from "@/data/offer";

export default function Home() {
  return (
    <div className={`${s.story} ${hubFonts}`}>
      <DayProvider>
        <section className={s.hero} id="hub" style={{ scrollMarginTop: 68 }}>
          <div className={s.wrap}>
            <div className={s.heroTop}>
              <h1>Keep your reps in front of customers.</h1>
              <div>
                <p>
                  Sales Hub handles what sends them back to a laptop: sample orders, ERP entry, follow-ups, call notes, decks.
                  It’s built for outside reps at materials distributors, and every rep can make it their own.
                </p>
                <div className={s.heroBtns}>
                  <a href="#call" className="btn btn-primary">
                    Set up a call
                  </a>
                  <a href="#tuesday" className="btn btn-ghost">
                    Work a rep’s Tuesday
                  </a>
                </div>
              </div>
            </div>
            <Hub />
            <p className={s.fine}>
              Go ahead, click around. The company, the customers and the numbers are made up. My month, Presentations and
              Calendar are new for this demo. The rest of the menu comes from{" "}
              <Link href="/sales-hub">the Sales Hub I’m building</Link>.
            </p>
          </div>
        </section>

        <section className={s.light}>
          <div className={s.wrap}>
            <MakeItHers />
          </div>
        </section>

        <div className={s.day} id="tuesday" style={{ scrollMarginTop: 68 }}>
          <div className={s.wrap}>
            <div className={s.open}>
              <h2>Now work her Tuesday.</h2>
              <p>
                Dana’s on commission. She sells to architects, chases contractors, and has an hour of email before her first
                stop. You’re Dana. Press the buttons.
              </p>
            </div>
          </div>
          <Bar />
          <div className={s.wrap}>
            <section className={s.beat}>
              <div className={s.head}>
                <span className={s.time}>6:55 AM</span>
                <h2>She’s short, with nine selling days left.</h2>
                <p>
                  There’s $27,650 of sold material sitting in the warehouse because nobody picked a delivery day. It doesn’t
                  count until it ships. Text all three.
                </p>
              </div>
              <Panel>
                <Month />
              </Panel>
            </section>

            <section className={s.beat}>
              <div className={s.head}>
                <span className={s.time}>7:02 AM</span>
                <h2>Her email is already orders.</h2>
                <p>
                  Four people asked for samples four different ways. Each one’s been read and matched to the catalog. When it
                  can’t tell which grey somebody means, it asks her.
                </p>
              </div>
              <Panel>
                <Samples />
              </Panel>
            </section>

            <section className={s.beat}>
              <div className={s.head}>
                <span className={s.time}>7:05 AM</span>
                <h2>Four jobs the ERP has never heard of.</h2>
                <p>
                  Somebody emails a finish schedule. Somebody texts a photo of the plans. The quote goes out, the job never gets
                  logged, and nobody follows up.
                </p>
              </div>
              <Panel>
                <Jobs />
              </Panel>
            </section>

            <section className={`${s.beat} ${s.side}`}>
              <div className={s.head}>
                <span className={s.time}>9:10 AM</span>
                <h2>Eleven seconds in the car.</h2>
                <p>
                  The site walk’s over. She used to type this up at nine at night, or forget it. Now she says it once, before
                  she pulls out of the lot.
                </p>
              </div>
              <PhonePanel time="9:10" label="Dana’s phone after the site walk">
                <CarNote />
              </PhonePanel>
            </section>

            <section className={s.beat}>
              <div className={s.head}>
                <span className={s.time}>12:00 PM</span>
                <h2>Eleven architects at lunch. The deck’s done.</h2>
                <p>
                  It opens on their own building, because Dana’s always does. Flip through it, then ask it what architects always
                  ask. The answers come off the product sheet and the warehouse count.
                </p>
              </div>
              <Panel>
                <Deck />
              </Panel>
            </section>

            <section className={`${s.beat} ${s.side}`} data-flip="">
              <div className={s.head}>
                <span className={s.time}>1:20 PM</span>
                <h2>An hour and a half, wide open.</h2>
                <p>
                  Sales Hub knows who’s close, who has open work, and who she hasn’t seen since February. Pick one, and it texts
                  them for her.
                </p>
              </div>
              <PhonePanel time="1:20" label="Dana’s route for the day">
                <Route />
              </PhonePanel>
            </section>

            <section className={s.beat}>
              <div className={s.head}>
                <span className={s.time}>2:50 PM</span>
                <h2>A brochure before she leaves the parking lot.</h2>
                <p>Pick who it’s for and what goes in it. It pulls the photos, the slip ratings and the lead times.</p>
              </div>
              <Panel>
                <Brochure />
              </Panel>
            </section>

            <section className={s.beat}>
              <div className={s.head}>
                <span className={s.time}>4:15 PM</span>
                <h2>The follow-ups went out without her.</h2>
                <p>Samples that landed. Quotes that went quiet. Bids that were due yesterday. Everybody got asked.</p>
              </div>
              <Panel>
                <Sent />
              </Panel>
            </section>

            <section className={s.beat}>
              <div className={s.head}>
                <span className={s.time}>4:40 PM</span>
                <h2>Thirty-two empty days this summer.</h2>
                <p>Dana asked for this one in plain English. Everybody on this list has open jobs with her and hasn’t seen her in months.</p>
              </div>
              <Panel>
                <Calendar />
              </Panel>
            </section>

            <Recap />
          </div>
        </div>

        <section className={s.dark}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2>Dana’s worked so well that everybody copied it.</h2>
              <p>
                Then they made it their own. Same company, same data, same Tuesday morning. Four of them side by side.
              </p>
            </div>
            <FourPhones />
          </div>
        </section>

        <section className={s.light}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2>It all started with Dana’s.</h2>
              <p>
                A rep copies a workspace, changes what they want, and adds something nobody else had. Then somebody copies theirs.
                Tap a name to open it.
              </p>
            </div>
            <Tree />
          </div>
        </section>

        <section className={s.light}>
          <div className={s.wrap}>
            <Yours />
          </div>
        </section>

        <section className={s.dark}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2>Reps change the screen. You keep the keys.</h2>
              <p>Dana can paint it purple. She can’t change a price, and she only sees her own accounts.</p>
            </div>
            <div className={s.keys}>
              <div>
                <h3>Theirs</h3>
                <ul>
                  <li>What’s on the screen, and in what order</li>
                  <li>Colors, type size, language</li>
                  <li>Which follow-ups go out on their own, and how they sound</li>
                  <li>Tools they build, and who gets a copy</li>
                </ul>
              </div>
              <div>
                <h3>Yours, and locked</h3>
                <ul>
                  <li>Prices and price lists</li>
                  <li>Customer, order and stock records</li>
                  <li>Slip ratings, fire ratings, every product fact</li>
                  <li>Who sees which accounts, and what gets written to the ERP</li>
                </ul>
              </div>
            </div>
            <h3 className={s.teamHead}>And this is your Monday sales meeting.</h3>
            <Team />
            <p className={s.leave}>
              When Dana takes a job in Denver, everything she built stays with you, along with every copy.
            </p>
          </div>
        </section>
      </DayProvider>

      <section className={c.sec}>
        <div className={c.wrap}>
          <Hours />
        </div>
      </section>

      <section className={c.sec}>
        <div className={`${c.wrap} ${c.survey}`}>
          <h2>Architects want your reps in the room. They want an answer fast, too.</h2>
          <p>
            In an American Institute of Architects survey of 400 people, 73% favored meeting reps face to face. Only 36% were
            satisfied with how responsive reps were.{" "}
            <a href="https://www.architectmagazine.com/?p=344861" target="_blank" rel="noopener noreferrer">
              Architect magazine wrote it up in 2019
            </a>
            . A rep who’s typing can’t do either one.
          </p>
        </div>
      </section>

      <section className={c.sec}>
        <div className={c.wrap}>
          <h2>When to buy from somebody else.</h2>
          <div className={c.options}>
            <div>
              <h3>Your ERP’s own AI</h3>
              <p>
                If everything your reps need already lives in your ERP, turn that on first. It’s the shortest path, and you may
                already be paying for it.
              </p>
            </div>
            <div>
              <h3>A big platform</h3>
              <p>
                If you have a data team and the budget to match, somebody like Palantir can do more than I can.{" "}
                <a href="https://stockanalysis.com/stocks/pltr/transcripts/831738-aipcon-12/" target="_blank" rel="noopener noreferrer">
                  FleetPride
                </a>
                , a truck parts distributor with around 400 stores, works customer bids on it.
              </p>
            </div>
            <div className={c.us}>
              <h3>Clea</h3>
              <p>
                If your reps sell to architects and contractors, and you want something they’ll open on their own, call me. One
                rep’s running on it in {PILOT_LENGTH}, for {PILOT_PRICE}, and it’s built by somebody who did the job for six years.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={c.sec} id="start" style={{ scrollMarginTop: 68 }}>
        <div className={c.wrap}>
          <h2>
            {PILOT_LENGTH[0].toUpperCase() + PILOT_LENGTH.slice(1)}. One rep. {PILOT_PRICE}.
          </h2>
          <ol className={c.weeks}>
            {PILOT_STEPS.map((x) => (
              <li key={x.when}>
                <span>{x.when}</span>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={c.sec}>
        <div className={c.wrap}>
          <h2>What’s real today, and what’s a demo.</h2>
          <div className={c.real}>
            <div>
              <span>Working build</span>
              <h3>Sales Hub</h3>
              <p>
                Approvals, CRM, email, samples, meetings, routes and submittals, running on example data. I’m still
                building it, and no reps use it yet. The write-up shows the real screens and what broke along the way.
              </p>
              <Link href="/sales-hub">See the real screens</Link>
            </div>
            <div>
              <span>Try it now</span>
              <h3>Purchase orders</h3>
              <p>
                A PO goes in, a sales order comes out, and any line it isn’t sure about goes to a person. There’s a sample PO on
                this site you can run.
              </p>
              <Link href="/po-idp">Run the demo</Link>
            </div>
            <div>
              <span>In development</span>
              <h3>Copies like Ray’s and Theo’s</h3>
              <p>
                Reps changing their own screens and copying each other is what I’m building now. What you used on this page is a
                demo of it. The pilot is where yours gets built.
              </p>
              <a href="#start">See the two weeks</a>
            </div>
          </div>
        </div>
      </section>

      <section className={c.sec}>
        <div className={`${c.wrap} ${c.founder}`}>
          <Image src="/colton.jpg" alt="Colton, founder of Clea Solutions" width={474} height={474} sizes="340px" />
          <div>
            <h2>I did this job for six years before I wrote any code.</h2>
            <p>
              I’m Colton. I was an architectural sales rep for a commercial distributor. I keyed in the orders, I had the inbox
              that never emptied, and I did my call notes at the kitchen table.
            </p>
            <p>
              Then I taught myself to build the fix. When you call Clea, you get me. I’m the one who’ll sit with your reps, and I’m
              the one who writes the software.
            </p>
          </div>
        </div>
      </section>

      <section className={c.sec}>
        <div className={c.wrap}>
          <h2>Fair questions.</h2>
          <dl className={c.qa}>
            {QUESTIONS.map((x) => (
              <div key={x.q}>
                <dt>{x.q}</dt>
                <dd>{x.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={c.sec} id="call" style={{ scrollMarginTop: 68 }}>
        <div className={`${c.wrap} ${c.call}`}>
          <div>
            <h2>Tell me about one of your reps.</h2>
            <p className={c.lead}>
              Thirty minutes, free. I read every message myself and write back within two business days, usually sooner.
            </p>
          </div>
          <StartForm />
        </div>
      </section>
    </div>
  );
}

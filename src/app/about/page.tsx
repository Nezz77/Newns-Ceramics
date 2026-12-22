import type {Metadata} from "next";
import Link from "next/link";
import WheelFilm from "@/components/WheelFilm";

export const metadata:Metadata = {
  title: "About Chris Newns",
  description: "How Chris Newns came to ceramics in Sussex and went on to make wheel-thrown tableware and hand-built models of the houses of Al Balad in Jeddah."
};

export default function About() {
  return <>
    <section className="page-heading patterned">
      <div className="container">
        <h1>About Chris Newns</h1>
        <p>Artist biography</p>
      </div>
    </section>
    <section className="container section about-grid">
      <div>
        <WheelFilm/>
        <p className="caption">Chris at the wheel · Silent timelapse</p>
      </div>
      <div className="prose">
        <h2>From Sussex to Rotherham</h2>
        <p>Chris Newns first fell in love with ceramics while studying to become a primary school teacher at university in Sussex, England. Later, while teaching in Rotherham, he went to night school to develop his skills in hand-building and throwing on the wheel.</p>
        <h2>Wind towers and the potter’s wheel</h2>
        <p>Teaching took Chris to Dubai, where an American colleague encouraged his interest in ceramics and helped him develop his technique. Fascinated by Dubai’s wind tower houses, Chris began building models of them by hand in clay.</p>
        <p>His greatest influence came while teaching in Japan. A colleague from Wales introduced him to a Japanese approach to throwing in which the potter deliberately alters the shape of a pot while it is still on the wheel.</p>
        <h2>The houses of Al Balad</h2>
        <p>Chris eventually moved to Saudi Arabia. After retiring from school teaching, he began teaching ceramics at a university art club, where he has taught for fourteen years.</p>
        <p>In Al Balad, Jeddah’s historic quarter, the old Arabian houses rekindled his fascination with architecture. He now builds <Link href="/houses">ceramic models of these houses</Link> by hand.</p>
        <p>Retirement has also given Chris more time for commissions. His <Link href="/utilitarian-ware">utilitarian ware</Link> includes pots, mugs, cups and saucers, bowls, plates, serving bowls and platters, and traditional tagines.</p>
        <Link href="/#featured" className="button outline">See examples of Chris’s work</Link>
      </div>
    </section>
  </>;
}

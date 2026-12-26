import { ReviewedStackArt, StepsArt } from "@/components/art/teaching";
import { CountUp } from "@/components/ui/CountUp";
import { TEACHING_POINTS } from "@/data/home";

export function Teaching() {
  return (
    <section className="teaching pg-pe" id="teaching">
      <div className="shell">
        <header>
          <p className="kick">TEACHING, MENTORSHIP &amp; EDUCATION</p>
          <h2>Helping the Next Generation</h2>
          <p className="intro">
            My experience in education began when I transitioned from being a programming learner to supporting other
            learners.
          </p>
        </header>
        <div className="teach">
          <div className="card stairs-art" data-reveal>
            <StepsArt />
          </div>
          <div className="card reviewed lift" data-reveal>
            <ReviewedStackArt />
            <b>
              <CountUp value={2000} suffix="+" />
            </b>
            <span>student assignments reviewed</span>
          </div>
        </div>
        <p className="through">Through my instructional and community roles, I have:</p>
        <ul className="helps">
          {TEACHING_POINTS.map((point, i) => (
            <li key={point} className="lift" data-reveal>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="lesson">
          I learned that education is not only about transferring knowledge. It is about helping someone become confident
          enough to solve problems independently.
        </p>
      </div>
    </section>
  );
}

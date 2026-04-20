import { useState } from "react";

function About() {
  const [showMore, setShowMore] = useState(false);

  function showText() {
    setShowMore(true);
  }

  function hideText() {
    setShowMore(false);
  }

  return (
    <div className="page-box">
      <h1>About Me</h1>

      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores in porro reiciendis vitae, earum placeat ipsa voluptatibus blanditiis. Ipsa ducimus animi tempora, autem recusandae dignissimos voluptatem unde nulla quis natus.
      </p>

      <h3>Skills</h3>

      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
      </ul>

      <button onClick={showText}>Show more</button>

      {showMore && <button onClick={hideText}>Hide</button>}

      {showMore && (
        <p className="extra-text">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore earum laborum cum at doloribus facilis quo deleniti ut odio nesciunt quod commodi, maxime optio incidunt voluptas reiciendis, dolorem exercitationem natus?
        </p>
      )}
    </div>
  );
}

export default About;
import { useData } from "vike-react/useData";
import type { Data } from "./+data.js";
import React from "react";

export default function Page() {
  const { movie } = useData<Data>();

  return (
    <>
      {/*
        Please ensure 'Pathway Gothic One' font is loaded for the authentic Star Wars crawl look.
        You can add this to your main HTML file or CSS:
        <link href="https://fonts.googleapis.com/css2?family=Pathway+Gothic+One&display=swap" rel="stylesheet">
      */}
      <style>{`
        /* --- Global / Body Styles --- */
        body {
          margin: 0;
          height: 100vh;
          overflow: hidden; /* Hide scrollbars, essential for crawl */
          background: #000; /* Deep space black */
          font-family: 'Pathway Gothic One', sans-serif; /* Recommended for crawl */
          color: #feda4a; /* Classic Star Wars yellow */
          perspective: 400px; /* Crucial for 3D perspective effect */
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column; /* For proper stacking of elements like fade-in */
        }

        /* --- Intro Fade-in Text --- */
        .fade-in {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: #4bd5ee; /* Star Wars blue for intro */
          font-size: 4vw; /* Responsive font size */
          text-align: center;
          opacity: 0;
          animation: fadein 3s forwards; /* Animation for fading in and out */
          z-index: 10; /* Ensure it's above other elements */
          white-space: nowrap; /* Prevent line breaks for intro text */
        }

        @keyframes fadein {
          0% { opacity: 0; }
          50% { opacity: 1; }
          100% { opacity: 0; }
        }

        /* --- Crawl Container --- */
        .crawl-container {
          position: absolute;
          bottom: 0; /* Starts from the bottom */
          width: 60%; /* Controls the width of the text block */
          left: 20%; /* Centers the text block (100% - 60% = 40% / 2 = 20%) */
          height: auto;
          transform-origin: center bottom; /* Pivot point for 3D rotation */
          transform: rotateX(25deg); /* Initial tilt for the perspective effect */
          /* Two animations:
             1. crawl-start-delay: Makes container visible after intro fades out.
             2. crawl: Moves the text upwards and away.
             Both start after the fade-in animation (3s delay).
          */
          animation: crawl-start-delay 3s forwards, crawl 60s linear 3s forwards;
          opacity: 0; /* Initially hidden */
        }

        /* --- Crawl Text Styling --- */
        .crawl-text {
          font-size: 4vw; /* Responsive font size for crawl text */
          text-align: justify;
          line-height: 1.5;
          color: #feda4a; /* Classic Star Wars yellow */
        }

        .crawl-text p {
          margin-bottom: 0.8em;
          text-indent: 1em; /* Indent paragraphs slightly */
        }

        .crawl-text h1 {
          font-size: 1.5em; /* Larger for main titles */
          text-align: center;
          margin-top: 1em;
          margin-bottom: 1em;
          color: #feda4a;
        }

        /* --- Movie Details Section (within crawl) --- */
        .movie-details {
          text-align: center;
          font-size: 0.7em; /* Slightly smaller than crawl text */
          margin-top: 2em;
          padding-bottom: 100vh; /* Ensures content continues off-screen to allow full crawl */
          color: #4bd5ee; /* Blue for details for contrast */
        }

        .movie-details h1 {
          font-size: 1.2em;
          margin-bottom: 0.5em;
          color: #feda4a;
        }

        /* --- Keyframe Animations --- */
        @keyframes crawl-start-delay {
          0% { opacity: 0; }
          99% { opacity: 0; } /* Keep hidden until very last moment of delay */
          100% { opacity: 1; } /* Then make visible */
        }

        @keyframes crawl {
          0% {
            top: 100%; /* Start off-screen at the very bottom */
            transform: rotateX(25deg) translateZ(0); /* Maintain initial rotation */
          }
          100% {
            top: -200%; /* Adjust this value to ensure all text clears the top of the screen */
            transform: rotateX(25deg) translateZ(-2500px); /* Move away in Z-axis for deeper perspective effect */
          }
        }
      `}</style>

      {/* Intro text that fades in and out */}
      <div className="fade-in">
        A long time ago, in a galaxy far, far away....
      </div>

      {/* Main container for the crawling text */}
      <div className="crawl-container">
        <div className="crawl-text">
          <p className="episode-number">Episode IV</p>
          <h1>A NEW HOPE</h1>

          <p>
            It is a period of civil war. Rebel spaceships, striking from a
            hidden base, have won their first victory against the evil Galactic
            Empire.
          </p>
          <p>
            During the battle, Rebel spies managed to steal secret plans to the
            Empire's ultimate weapon, the DEATH STAR, an armored space station
            with enough power to destroy an entire planet.
          </p>
          <p>
            Pursued by the Empire's sinister agents, Princess Leia races home
            aboard her starship, custodian of the stolen plans that can save her
            people and restore freedom to the galaxy....
          </p>

          <p>
            Now, from the deepest archives of the Outer Rim, we bring you
            classified data on a notable planetary event:
          </p>

          {/* Injected content from pasted_2.txt */}
          <div className="movie-details">
            <h1>{movie.title}</h1>
            Release Date: {movie.release_date}
            <br />
            Director: {movie.director}
            <br />
            Producer: {movie.producer}
          </div>

          <p>
            These ancient records serve as a reminder of the enduring struggle
            between order and chaos, and the constant vigilance required to
            protect the ideals of the Republic.
          </p>
          <p>May the Force be with you.</p>
        </div>
      </div>
    </>
  );
}

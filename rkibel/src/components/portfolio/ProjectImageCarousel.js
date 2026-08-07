"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import energyComparison from "@/assets/projects/ahead-of-its-time/energy-comparison.png";
import latencyComparison from "@/assets/projects/ahead-of-its-time/latency-comparison.png";
import memoryComparison from "@/assets/projects/ahead-of-its-time/memory-comparison.png";
import pointerApplicationConcepts from "@/assets/projects/pointer/application-concepts.png";
import pointerCaptureWorkflow from "@/assets/projects/pointer/capture-to-ar-workflow.png";
import humanoidBehavior from "@/assets/projects/reward-hacking/humanoid-behavior.gif";
import navigationBehavior from "@/assets/projects/reward-hacking/navigation-behavior.gif";
import vlmJudge from "@/assets/projects/reward-hacking/vlm-judge.png";
import connectivityGraph from "@/assets/projects/semantic-3d/connectivity-graph.png";
import corruptionComparison from "@/assets/projects/semantic-3d/corruption-comparison.png";
import pointCloudTrajectory from "@/assets/projects/semantic-3d/point-cloud-trajectory.png";
import multimodalPerception from "@/assets/projects/temporal-scene/multimodal-perception.png";
import simplifiedScene from "@/assets/projects/temporal-scene/simplified-scene.png";
import temporalSegmentationComparison from "@/assets/projects/temporal-scene/temporal-segmentation-comparison.png";

const carousels = {
  "ahead-of-its-time": {
    label: "AheadOfItsTime benchmark comparison charts",
    slides: [
      {
        src: energyComparison,
        alt: "Energy efficiency comparisons for ResNet18, LSTM, LeNet, and GRU architectures",
      },
      {
        src: latencyComparison,
        alt: "Latency comparisons for ResNet18, LSTM, LeNet, and GRU architectures",
      },
      {
        src: memoryComparison,
        alt: "Memory consumption comparisons for ResNet18, LSTM, LeNet, and GRU architectures",
      },
    ],
  },
  pointer: {
    label: "POINTER augmented reality project images",
    slides: [
      {
        src: pointerCaptureWorkflow,
        alt: "POINTER workflow from object capture through persistent augmented reality placement",
      },
      {
        src: pointerApplicationConcepts,
        alt: "POINTER information augmentation and tangible input application concepts",
      },
    ],
  },
  "reward-hacking": {
    label: "Reward hacking evaluation project media",
    slides: [
      {
        src: vlmJudge,
        alt: "A sequence of video frames flowing into a vision-language model judge that produces a verdict and reward",
        imageClassName: "p-3 sm:p-4",
      },
      {
        src: navigationBehavior,
        alt: "Animated navigation behavior from a reward hacking simulation",
        animated: true,
      },
      {
        src: humanoidBehavior,
        alt: "Animated humanoid behavior from a reward hacking simulation",
        animated: true,
      },
    ],
  },
  "semantic-3d": {
    label: "Semantic 3D reconstruction project images",
    slides: [
      {
        src: pointCloudTrajectory,
        alt: "Reconstructed neighborhood point cloud with the simulated drone trajectory",
      },
      {
        src: connectivityGraph,
        alt: "Communication graph showing connectivity among 16 drones at a 25-meter threshold",
      },
      {
        src: corruptionComparison,
        alt: "AirSim corruption study alongside predicted depth and semantic segmentation",
      },
    ],
  },
  "temporal-scene": {
    label: "Temporal scene simplification project images",
    slides: [
      {
        src: multimodalPerception,
        alt: "Egocentric cooking scene with gaze, depth, saliency, and object tracking outputs",
      },
      {
        src: temporalSegmentationComparison,
        alt: "Temporal comparison of an egocentric cooking frame and three scene segmentation masks",
      },
      {
        src: simplifiedScene,
        alt: "Simplified egocentric scene highlighting the arm, scene, and foreground objects",
      },
    ],
  },
};

export default function ProjectImageCarousel({ project }) {
  const { label, slides } = carousels[project];
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (isPaused || prefersReducedMotion.matches) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [isPaused, slides.length]);

  const showPrevious = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <div
      className="group/carousel relative h-full overflow-hidden"
      role="region"
      aria-label={label}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div
        className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${activeSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={slide.alt} className="project-carousel-slide relative h-full min-w-full">
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder={slide.animated ? "empty" : "blur"}
              unoptimized={slide.animated}
              className={`object-contain ${slide.imageClassName ?? ""}`}
              aria-hidden={index !== activeSlide}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={showPrevious}
        className="absolute left-2 top-1/2 z-20 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-slate-950/75 text-sm text-white opacity-0 backdrop-blur transition hover:border-cyan-300/50 hover:text-cyan-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 group-hover/carousel:opacity-100"
        aria-label="Show previous project image"
      >
        <span aria-hidden="true">‹</span>
      </button>
      <button
        type="button"
        onClick={showNext}
        className="absolute right-2 top-1/2 z-20 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-slate-950/75 text-sm text-white opacity-0 backdrop-blur transition hover:border-cyan-300/50 hover:text-cyan-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 group-hover/carousel:opacity-100"
        aria-label="Show next project image"
      >
        <span aria-hidden="true">›</span>
      </button>

      <div className="absolute inset-x-0 bottom-2 z-20 flex justify-center gap-1.5">
        {slides.map((slide, index) => (
          <button
            key={slide.alt}
            type="button"
            onClick={() => setActiveSlide(index)}
            className={`h-1.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
              index === activeSlide ? "w-5 bg-cyan-300" : "w-1.5 bg-white/55 hover:bg-white/80"
            }`}
            aria-label={`Show project image ${index + 1} of ${slides.length}`}
            aria-current={index === activeSlide ? "true" : undefined}
          />
        ))}
      </div>

    </div>
  );
}

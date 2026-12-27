import React from 'react';
import aureliaImg from '../assets/project-aurelia.jpg';
import brewTheoryImg from '../assets/project-brew-theory.jpg';
import asterEstatesImg from '../assets/project-aster-estates.jpg';
import velocityImg from '../assets/project-velocity.jpg';
import purevaImg from '../assets/project-pureva.jpg';
import nexbyteImg from '../assets/project-nexbyte.jpg';

const IMAGE_MAP: Record<string, string> = {
  aurelia: aureliaImg,
  'brew-theory': brewTheoryImg,
  'aster-estates': asterEstatesImg,
  velocity: velocityImg,
  pureva: purevaImg,
  nexbyte: nexbyteImg,
};

interface ProjectArtworkProps {
  projectId: string;
  alt: string;
  className?: string;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({
  projectId,
  alt,
  className = '',
}) => {
  const src = IMAGE_MAP[projectId] || aureliaImg;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-cover object-center ${className}`}
    />
  );
};

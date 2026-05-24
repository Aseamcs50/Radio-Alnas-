import React, { useRef, useState } from 'react';

const AudioPlayer = ({ src, title }) => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    if (playing) audioRef.current.pause();
    else audioRef.current.play();
    setPlaying(!playing);
  };

  const download = () => {
    const link = document.createElement('a');
    link.href = src;
    link.download = 'podcast.mp3';
    link.click();
  };

  return (
    <div className="audio-player">
      <button onClick={togglePlay}>{playing ? '⏸️' : '▶️'}</button>
      <span>{title}</span>
      <audio ref={audioRef} src={src} />
      <button onClick={download}>⬇️ تحميل</button>
    </div>
  );
};

export default AudioPlayer;
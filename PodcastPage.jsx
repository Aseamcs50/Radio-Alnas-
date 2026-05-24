import React, { useState, useEffect } from 'react';
import { getPodcasts, addPodcast, deletePodcast } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import AudioPlayer from '../components/Podcast/AudioPlayer';

const PodcastPage = () => {
  const [podcasts, setPodcasts] = useState([]);
  const { isEditor } = useAuth();
  const [title, setTitle] = useState('');
  const [audioFile, setAudioFile] = useState(null);

  const loadPodcasts = () => setPodcasts(getPodcasts());

  useEffect(() => {
    loadPodcasts();
  }, []);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!audioFile || !title) return;
    const audioUrl = URL.createObjectURL(audioFile);
    addPodcast({ title, audioUrl, fileName: audioFile.name });
    setTitle('');
    setAudioFile(null);
    loadPodcasts();
  };

  const handleDelete = (id) => {
    if (window.confirm('حذف؟')) {
      deletePodcast(id);
      loadPodcasts();
    }
  };

  return (
    <div>
      {isEditor() && (
        <form onSubmit={handleUpload} className="upload-form">
          <input type="text" placeholder="عنوان البودكاست" value={title} onChange={e => setTitle(e.target.value)} required />
          <input type="file" accept="audio/*" onChange={e => setAudioFile(e.target.files[0])} required />
          <button type="submit">رفع بودكاست</button>
        </form>
      )}
      <div className="podcast-list">
        {podcasts.map(pod => (
          <div key={pod.id} className="podcast-item">
            <AudioPlayer src={pod.audioUrl} title={pod.title} />
            {isEditor() && <button onClick={() => handleDelete(pod.id)}>حذف</button>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PodcastPage;
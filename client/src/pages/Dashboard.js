import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Upload, AlertTriangle, FileText, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Dashboard({ user }) {
  const [videos, setVideos] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [violations, setViolations] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchVideos();
    fetchStats();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await axios.get('/api/videos', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setVideos(response.data);
    } catch (error) {
      console.error('Error fetching videos:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/violations/stats/summary', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleVideoSelect = async (video) => {
    setSelectedVideo(video);
    try {
      const response = await axios.get(`/api/violations/video/${video.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setViolations(response.data);
    } catch (error) {
      console.error('Error fetching violations:', error);
    }
  };

  const handleUpload = async () => {
    if (user.subscription_tier === 'free' && user.trial_used) {
      navigate('/pricing');
      return;
    }

    const filename = prompt('Enter video filename:');
    if (!filename) return;

    try {
      const response = await axios.post('/api/videos/upload',
        { filename, duration: 300 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setVideos([...videos, response.data.video]);
      alert('Video uploaded and analyzed successfully!');
    } catch (error) {
      alert('Error uploading video: ' + error.response?.data?.error);
    }
  };

  const heatmapData = stats ? [
    { name: '4th', count: stats.by_amendment['4th'] || 0, color: '#ef4444' },
    { name: '5th', count: stats.by_amendment['5th'] || 0, color: '#f97316' },
    { name: '6th', count: stats.by_amendment['6th'] || 0, color: '#eab308' },
    { name: '14th', count: stats.by_amendment['14th'] || 0, color: '#ef4444' }
  ] : [];

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Dashboard</h2>
          <p className="text-gray-400">Analyze videos for constitutional violations</p>
        </div>
        <button
          onClick={handleUpload}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded flex items-center gap-2 font-semibold"
        >
          <Upload size={20} /> Upload Video
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm">Total Videos</p>
          <p className="text-3xl font-bold">{videos.length}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm">Total Violations</p>
          <p className="text-3xl font-bold">{stats?.total_violations || 0}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm">Reviewed</p>
          <p className="text-3xl font-bold">{stats?.by_status?.reviewed || 0}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm">Flagged</p>
          <p className="text-3xl font-bold text-red-400">{stats?.by_status?.flagged || 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-semibold mb-4">Your Videos</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {videos.length === 0 ? (
              <p className="text-gray-400">No videos uploaded yet. Upload your first video to get started!</p>
            ) : (
              videos.map(video => (
                <div
                  key={video.id}
                  onClick={() => handleVideoSelect(video)}
                  className={`p-4 rounded cursor-pointer transition border ${selectedVideo?.id === video.id ? 'bg-gray-700 border-blue-500' : 'bg-gray-900 border-gray-700 hover:border-gray-500'}`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{video.filename}</p>
                      <p className="text-sm text-gray-400">{new Date(video.uploaded_at).toLocaleDateString()}</p>
                    </div>
                    <span className={`px-3 py-1 rounded text-xs font-bold ${video.status === 'completed' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'}`}>
                      {video.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FileText size={20} className="text-purple-400" />
            Amendment Heatmap
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={heatmapData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
                <Bar dataKey="count">
                  {heatmapData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {selectedVideo && (
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle size={20} className="text-red-500" />
            Violations in {selectedVideo.filename}
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {violations.length === 0 ? (
              <p className="text-gray-400">No violations detected in this video.</p>
            ) : (
              violations.map(v => (
                <div key={v.id} className="bg-gray-900 p-4 rounded border border-gray-700">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-red-400">{v.amendment} Amendment</p>
                      <p className="text-sm text-gray-300">{v.description}</p>
                      <p className="text-xs text-gray-500 mt-2">{v.remedy_suggestion}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-blue-400">{(v.confidence * 100).toFixed(0)}%</p>
                      <p className="text-xs text-gray-400">{v.timestamp_start?.toFixed(1)}s - {v.timestamp_end?.toFixed(1)}s</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

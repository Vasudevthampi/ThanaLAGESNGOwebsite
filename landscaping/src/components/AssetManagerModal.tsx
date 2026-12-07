import React, { useState } from 'react';
import { Upload, X, Trash2, CheckCircle, RefreshCw, Sparkles, ImagePlus } from 'lucide-react';
import {
  BrandMediaState,
  DEFAULT_HERO_IMAGE,
  DEFAULT_HERO_VIDEO_POSTER,
  saveBrandMedia,
  resetBrandMedia,
  ProjectItem,
} from '../utils/brandMedia';

interface AssetManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandMedia: BrandMediaState;
  onUpdateMedia: (newMedia: BrandMediaState) => void;
}

export const AssetManagerModal: React.FC<AssetManagerModalProps> = ({
  isOpen,
  onClose,
  brandMedia,
  onUpdateMedia,
}) => {
  const [activeTab, setActiveTab] = useState<'logo' | 'hero' | 'projects'>('logo');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [notificationType, setNotificationType] = useState<'success' | 'error'>('success');

  // New project form state
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectLocation, setNewProjectLocation] = useState('');
  const [newProjectCategory, setNewProjectCategory] = useState<'villas' | 'courtyards' | 'terraces' | 'water'>('villas');
  const [newProjectImage, setNewProjectImage] = useState<string | null>(null);

  if (!isOpen) return null;

  const showNotification = (msg: string, type: 'success' | 'error' = 'success') => {
    setNotificationType(type);
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const persistMedia = (updated: BrandMediaState, message: string) => {
    if (!saveBrandMedia(updated)) {
      showNotification(
        'Could not save this image in your browser storage. Try a smaller image or remove an uploaded project photo.',
        'error',
      );
      return false;
    }

    onUpdateMedia(updated);
    showNotification(message);
    return true;
  };

  const readImageFile = (file: File, onRead: (imageData: string) => void) => {
    if (!file.type.startsWith('image/')) {
      showNotification('Choose an image file to continue.', 'error');
      return;
    }
    if (file.size > 2_000_000) {
      showNotification('Choose an image smaller than 2 MB for browser storage.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        showNotification('The selected image could not be read. Please try another file.', 'error');
        return;
      }
      onRead(reader.result);
    };
    reader.onerror = () => {
      showNotification('The selected image could not be read. Please try another file.', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    readImageFile(file, (imageData) => {
      persistMedia(
        { ...brandMedia, logoUrl: imageData },
        'Thanal logo uploaded successfully. The site header is now updated.',
      );
    });
  };

  const handleHeroFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    readImageFile(file, (imageData) => {
      persistMedia(
        { ...brandMedia, heroImage: imageData },
        'Hero video poster updated successfully.',
      );
    });
  };

  const handleProjectFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    readImageFile(file, setNewProjectImage);
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectTitle.trim() || !newProjectImage) {
      showNotification('Please provide a project title and select an image.', 'error');
      return;
    }

    const categoryLabels = {
      villas: 'Residential Villa',
      courtyards: 'Courtyard Sanctuary',
      terraces: 'Terrace & Rooftop',
      water: 'Water Sanctuary',
    };

    const newProject: ProjectItem = {
      id: `custom-${Date.now()}`,
      title: newProjectTitle,
      category: newProjectCategory,
      categoryLabel: categoryLabels[newProjectCategory],
      location: newProjectLocation || 'Kerala, India',
      area: '2,500 sq.ft',
      duration: '6 Weeks',
      description: 'Custom landscape architecture executed by Thanal Landscapes.',
      image: newProjectImage,
      plantPalette: ['Native Palms', 'Ficus Microcarpa', 'Zoysia Matrella', 'Alocasia'],
      materials: ['Natural River Stone', 'Granite Pavers', 'Teak Wood'],
    };

    const updated: BrandMediaState = {
      ...brandMedia,
      customProjects: [newProject, ...brandMedia.customProjects],
    };

    if (!persistMedia(updated, 'Project added to Thanal portfolio.')) return;
    setNewProjectTitle('');
    setNewProjectLocation('');
    setNewProjectImage(null);
  };

  const handleResetToDefaults = () => {
    if (confirm('Reset logo and photos back to Thanal default architectural design assets?')) {
      try {
        const reset = resetBrandMedia();
        onUpdateMedia(reset);
        showNotification('Reset to curated default assets.');
      } catch (error) {
        console.error('Failed to reset saved brand media', error);
        showNotification('Could not reset saved media in this browser.', 'error');
      }
    }
  };

  const handleRemoveLogo = () => {
    persistMedia(
      { ...brandMedia, logoUrl: null },
      'Custom logo removed. The default Thanal emblem is restored.',
    );
  };

  const handleRemoveProject = (id: string) => {
    const updated: BrandMediaState = {
      ...brandMedia,
      customProjects: brandMedia.customProjects.filter((p) => p.id !== id),
    };
    persistMedia(updated, 'Project removed from portfolio.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="asset-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/60 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl my-8 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-2xl p-6 sm:p-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-stone-100 dark:border-stone-800">
          <div>
            <h2 id="asset-modal-title" className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-stone-100">
              Upload Company Photos &amp; Logo
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
              Upload your official Thanal logo, video poster, and project photography. Changes update the live site immediately!
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Media Manager"
            className="p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feedback alert */}
        {successMessage && (
          <div
            role={notificationType === 'error' ? 'alert' : 'status'}
            className={`mt-4 flex items-center gap-2 rounded-lg border p-3 text-xs animate-fade-in ${
              notificationType === 'error'
                ? 'border-rose-200 bg-rose-50 text-rose-800'
                : 'border-emerald-200 bg-emerald-50 text-forest-900'
            }`}
          >
            <CheckCircle
              className={`h-4 w-4 shrink-0 ${
                notificationType === 'error' ? 'text-rose-600' : 'text-emerald-600'
              }`}
            />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Tab switcher */}
        <div className="flex items-center gap-1 p-1 mt-6 bg-stone-100 dark:bg-stone-800/60 rounded-lg">
          <button
            onClick={() => setActiveTab('logo')}
            className={`flex-1 py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors ${
              activeTab === 'logo'
                ? 'bg-white dark:bg-stone-800 text-forest-950 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
            }`}
          >
            Company Logo
          </button>
          <button
            onClick={() => setActiveTab('hero')}
            className={`flex-1 py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors ${
              activeTab === 'hero'
                ? 'bg-white dark:bg-stone-800 text-forest-950 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
            }`}
          >
            Video Poster
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex-1 py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors ${
              activeTab === 'projects'
                ? 'bg-white dark:bg-stone-800 text-forest-950 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
            }`}
          >
            Project Photos
          </button>
        </div>

        {/* Tab 1: Logo Upload */}
        {activeTab === 'logo' && (
          <div className="mt-6 space-y-6">
            <div className="p-4 bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-800 rounded-xl space-y-3">
              <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block">
                Current Brand Logo
              </span>
              <div className="flex items-center justify-between p-4 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg">
                <div className="flex items-center gap-4">
                  {brandMedia.logoUrl ? (
                    <img
                      src={brandMedia.logoUrl}
                      alt="Uploaded Thanal Logo"
                      className="h-10 w-auto object-contain max-w-[120px]"
                    />
                  ) : (
                    <div className="p-2 rounded bg-forest-900 text-stone-warm text-xs font-serif font-bold">
                      Default Thanal Emblem
                    </div>
                  )}
                  <div className="text-xs">
                    <p className="font-semibold text-forest-950 dark:text-stone-200">
                      {brandMedia.logoUrl ? 'Custom Attached Logo' : 'Default Architectural Emblem'}
                    </p>
                    <p className="text-stone-500">
                      {brandMedia.logoUrl ? 'Stored locally in browser' : 'Native SVG Canopy'}
                    </p>
                  </div>
                </div>

                {brandMedia.logoUrl && (
                  <button
                    onClick={handleRemoveLogo}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded transition-colors text-xs flex items-center gap-1"
                    title="Remove custom logo"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* Upload Area */}
            <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-stone-300 dark:border-stone-700 hover:border-forest-700 dark:hover:border-forest-500 rounded-xl cursor-pointer bg-stone-50/50 dark:bg-stone-800/20 transition-colors group">
              <Upload className="w-8 h-8 text-stone-400 group-hover:text-forest-700 dark:group-hover:text-forest-400 transition-colors mb-2" />
              <span className="text-sm font-semibold text-forest-900 dark:text-stone-200">
                Click to upload company logo file
              </span>
              <span className="text-xs text-stone-500 mt-1">
                PNG, SVG, JPG, or WebP (transparent background recommended)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoFileChange}
                className="hidden"
              />
            </label>
          </div>
        )}

        {/* Tab 2: Video Poster Upload */}
        {activeTab === 'hero' && (
          <div className="mt-6 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block">
                Current Video Poster
              </span>
              <div className="relative rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 aspect-16/9 bg-stone-100">
                <img
                  src={
                    brandMedia.heroImage === DEFAULT_HERO_IMAGE
                      ? DEFAULT_HERO_VIDEO_POSTER
                      : brandMedia.heroImage
                  }
                  alt="Thanal video poster"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-stone-300 dark:border-stone-700 hover:border-forest-700 dark:hover:border-forest-500 rounded-xl cursor-pointer bg-stone-50/50 dark:bg-stone-800/20 transition-colors group">
              <Upload className="w-8 h-8 text-stone-400 group-hover:text-forest-700 dark:group-hover:text-forest-400 transition-colors mb-2" />
              <span className="text-sm font-semibold text-forest-900 dark:text-stone-200">
                Upload a custom video poster
              </span>
              <span className="text-xs text-stone-500 mt-1">
                Shared by desktop and mobile; shown while video loads or when reduced motion is enabled.
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleHeroFileChange}
                className="hidden"
              />
            </label>
          </div>
        )}

        {/* Tab 3: Projects */}
        {activeTab === 'projects' && (
          <div className="mt-6 space-y-6 max-h-[50vh] overflow-y-auto pr-1">
            {/* Add Project Form */}
            <form onSubmit={handleAddProject} className="p-4 bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-800 rounded-xl space-y-3">
              <h4 className="font-semibold text-forest-900 dark:text-stone-200 text-sm flex items-center gap-2">
                <ImagePlus className="w-4 h-4 text-forest-700" />
                Add New Company Project Photo
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-stone-600 dark:text-stone-400 mb-1 font-medium">Project Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Palm Grove Villa Sanctuary"
                    value={newProjectTitle}
                    onChange={(e) => setNewProjectTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-forest-700"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 dark:text-stone-400 mb-1 font-medium">Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Calicut, Kerala"
                    value={newProjectLocation}
                    onChange={(e) => setNewProjectLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-forest-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-stone-600 dark:text-stone-400 mb-1 font-medium">Category</label>
                <select
                  value={newProjectCategory}
                  onChange={(e) => {
                    const category = e.target.value;
                    if (
                      category === 'villas' ||
                      category === 'courtyards' ||
                      category === 'terraces' ||
                      category === 'water'
                    ) {
                      setNewProjectCategory(category);
                    }
                  }}
                  className="asset-manager-select w-full text-xs px-4 py-2.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-full focus:outline-none focus:ring-1 focus:ring-forest-700"
                >
                  <option value="villas">Residential Villa</option>
                  <option value="courtyards">Courtyard Sanctuary</option>
                  <option value="terraces">Terrace &amp; Rooftop</option>
                  <option value="water">Water Sanctuary</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-stone-600 dark:text-stone-400 mb-1 font-medium">Project Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProjectFileChange}
                  className="w-full text-xs text-stone-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-forest-900 file:text-white hover:file:bg-forest-800"
                />
              </div>

              {newProjectImage && (
                <div className="h-28 w-auto rounded-lg overflow-hidden border border-stone-200">
                  <img src={newProjectImage} alt="Preview" className="h-full w-full object-cover" />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2 px-4 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 transition-colors rounded-lg shadow-xs"
              >
                Save Project to Portfolio
              </button>
            </form>

            {/* List of current projects */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block">
                Current Projects ({brandMedia.customProjects.length})
              </span>
              <div className="space-y-2">
                {brandMedia.customProjects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between p-2.5 bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-800 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <img src={project.image} alt={project.title} className="w-12 h-12 rounded object-cover" />
                      <div>
                        <h5 className="text-xs font-semibold text-forest-950 dark:text-stone-200">{project.title}</h5>
                        <p className="text-[11px] text-stone-500">{project.categoryLabel} · {project.location}</p>
                      </div>
                    </div>
                    {brandMedia.customProjects.length > 1 && (
                      <button
                        onClick={() => handleRemoveProject(project.id)}
                        className="p-1.5 text-stone-400 hover:text-rose-600 transition-colors"
                        title="Remove project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="mt-8 pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <button
            onClick={handleResetToDefaults}
            className="text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Defaults</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 transition-colors rounded-lg shadow-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

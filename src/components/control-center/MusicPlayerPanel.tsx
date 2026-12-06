import { useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, FastForward, Rewind } from 'lucide-react';
import { ControlCenterPanelKey } from './ControlCenterScene3D';

export const CONTROL_CENTER_ALBUM_ART =
  '/src/assets/images/ship_ocean_album_1796582276719.jpg';

const TRACKS = [
  { title: 'Useless Desires', artist: 'Patty Griffin – Impo...' },
  { title: 'Northern Drift', artist: 'Aswin Sajan – Harbor' },
  { title: 'Quiet Horizon', artist: 'Patty Griffin – Live' },
];

interface MusicPlayerPanelProps {
  onHoverPanel: (key: ControlCenterPanelKey) => void;
  reducedMotion: boolean;
}

export function MusicPlayerPanel({
  onHoverPanel,
  reducedMotion,
}: MusicPlayerPanelProps) {
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const track = TRACKS[trackIndex];

  return (
    <motion.div
      onMouseEnter={() => onHoverPanel('music')}
      onMouseLeave={() => onHoverPanel(null)}
      whileHover={reducedMotion ? undefined : { scale: 1.02 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="flex h-full min-h-[118px] sm:min-h-[136px] w-full flex-col justify-between rounded-[24px] p-3 sm:p-3.5 text-white"
      style={{
        backgroundColor: 'rgba(167, 199, 231, 0.56)',
        border: '1px solid rgba(255, 255, 255, 0.34)',
      }}
    >
      {/* Album Art Thumbnail */}
      <div className="flex items-start justify-start">
        <div className="h-[44px] w-[44px] shrink-0 overflow-hidden rounded-[9px] bg-[#2B3B4E] shadow">
          {!imgFailed ? (
            <img
              src={CONTROL_CENTER_ALBUM_ART}
              alt={`${track.title} album art`}
              width={44}
              height={44}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#6D93B8] to-[#263C54] text-[10px] font-semibold text-white">
              ♪
            </div>
          )}
        </div>
      </div>

      {/* Track Title & Artist */}
      <div className="mt-2 min-w-0 leading-[1.2]">
        <div className="truncate text-[14px] font-bold text-white md:text-[15px]">
          {track.title}
        </div>
        <div className="mt-0.5 truncate text-[12px] font-normal text-white/90 md:text-[13px]">
          {track.artist}
        </div>
      </div>

      {/* Transport Controls */}
      <div className="mt-2 flex items-center justify-around px-1 pt-0.5">
        <motion.button
          type="button"
          aria-label="Previous track"
          whileHover={reducedMotion ? undefined : { scale: 1.08 }}
          whileTap={reducedMotion ? undefined : { scale: 0.92 }}
          onClick={() =>
            setTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length)
          }
          className="flex h-8 w-8 items-center justify-center rounded-full text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
        >
          <Rewind className="h-4 w-4 fill-white" aria-hidden="true" />
        </motion.button>

        <motion.button
          type="button"
          aria-label={playing ? 'Pause' : 'Play'}
          whileHover={
            reducedMotion
              ? undefined
              : {
                  scale: [1, 1.05, 1],
                  transition: { duration: 0.6, repeat: Infinity, ease: 'easeInOut' },
                }
          }
          whileTap={reducedMotion ? undefined : { scale: 0.92 }}
          onClick={() => setPlaying((prev) => !prev)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
        >
          {playing ? (
            <Pause className="h-5 w-5 fill-white" aria-hidden="true" />
          ) : (
            <Play className="h-5 w-5 fill-white" aria-hidden="true" />
          )}
        </motion.button>

        <motion.button
          type="button"
          aria-label="Next track"
          whileHover={reducedMotion ? undefined : { scale: 1.08 }}
          whileTap={reducedMotion ? undefined : { scale: 0.92 }}
          onClick={() => setTrackIndex((prev) => (prev + 1) % TRACKS.length)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
        >
          <FastForward className="h-4 w-4 fill-white" aria-hidden="true" />
        </motion.button>
      </div>
    </motion.div>
  );
}

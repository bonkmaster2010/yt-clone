import ShortCard from './ShortCard';
import videos from '../../../public/videos.json';
import SectionHeader from './SectionHeader';
import { getRandomVideos, parseDuration } from '../../utils/util_fns';
import '../../styles/Sections.css';

// Short section to use in main page like youtube :)
function RSS(){

    const shorts = getRandomVideos(videos.filter(v => parseDuration(v.statistics.duration) <= 120 && v.channelInfo.channelThumbnail), 5)
    .filter(v => v.thumbnails.medium && v.channelInfo.channelThumbnail);

    return (
          <div className='rss-cont-wrapper' >
            <SectionHeader svg="shorts-section-header-svg" text="Shorts"/>

            <div className='rss-cont'>
            {shorts.map((v, i) => (
              <ShortCard 
              key={`${v.videoId} - ${i}`}
              video={v}
              onSelect={() => console.log('TEST')}
              />
            ))}
            </div>

         </div>
    )
}
export default RSS;
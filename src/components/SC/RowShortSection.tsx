import ShortCard from './ShortCard';
import videos from '../../../videos.json';
import { getRandomVideos, parseDuration } from '../../utils/util_fns';
import '../../styles/Sections.css';

// Short section to use in main page like youtube :)
function RSS(){

    const shorts = getRandomVideos(videos.filter(v => parseDuration(v.statistics.duration) <= 60 && v.channelInfo.channelThumbnail), 1);

    return (
        <div className="rss-cont">
          {shorts.map((v, i) => (
            <ShortCard 
            key={`${v.videoId} - ${i}`}
            video={v}
            onSelect={() => console.log('TEST')}
            />
          ))}
        </div>
    )
}
export default RSS;
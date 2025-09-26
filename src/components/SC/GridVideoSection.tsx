import videos from '../../../videos.json';
import VideoCard from './VideoCard';
import { useState } from 'react';
import { getRandomVideos, parseDuration } from '../../utils/util_fns';
import '../../styles/Sections.css';

function GVS(){
  const [appliedTag, setAppliedTag] = useState<string>('');
  const tags = ['tag 1', 'tag 2', 'tag 3'];

  const vids = videos.filter(v => parseDuration(v.statistics.duration) > 60); 
  const data = getRandomVideos(vids, 20);

    return (
        <div className='gvs-main-cont'> 
          <div className='gvs-tags-section'>
            {tags.map((t, i) => (
              <p 
              className={`gvs-tag ${appliedTag == t ? 'applied' : ''}`}
              onClick={() => setAppliedTag(t)}
              key={`${t} - ${i}`}>{t}</p>
            ))}
          </div>

          <div className='gvs-videos-cont'>
            {data.map((v, i) => (
                <VideoCard
                 key={i}
                 video={v}
                 onSelect={(vi: any) => console.log(vi)}
                />
            ))}
          </div>
        </div>
    )
};
export default GVS;
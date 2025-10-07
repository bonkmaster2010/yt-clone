import { useState } from 'react';
import GVS from './components/SC/GridVideoSection'
import RSS from './components/SC/RowShortSection'
import './styles/App.css'

function App() {

  const [appliedTag, setAppliedTag] = useState<string>('All');
  const tags = ['All', 'Mixes', 'tag 3'];

  return (
    <div className='main-app-cont'>

      <div className='gvs-tags-section'>
        {tags.map((t, i) => (
          <p 
          className={`gvs-tag ${appliedTag == t ? 'applied' : ''}`}
          onClick={() => setAppliedTag(t)}
          key={`${t} - ${i}`}>
            {t}
          </p>
        ))}
      </div>

      <GVS/>
      <RSS/>
      <GVS/>
      <RSS/>
      <GVS last={true}/>
    </div>
  )
}

export default App

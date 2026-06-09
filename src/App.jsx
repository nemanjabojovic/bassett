import { useRef, useState, useEffect } from 'react'
import JolaPlayer from './components/JolaPlayer'
import LeftSidebar from './components/LeftSidebar'
import data from './components/JolaPlayer/data.json'

const frame = data.frames[0]
const brand = { ...data.brands.find(b => b.id === frame.brandId), shorthand: frame.brandId, brandShorthand: frame.brandId }

const configuratorType = { name: 'Static Frames', numberOfBatches: 1, additionalOptions: null, collections: [] }

const playerOptions = {
  containerId: 'player',
  loadingScreenId: 'loading-screen',
  frame,
  brand,
  data,
  fabric: [
    {
      texture: data.leathers[0],
      name: 'PrimaryCover',
    },
  ],
}

function App() {
  const playerRef = useRef(null)

  const [itemClicked, setItemClicked] = useState(null)
  const [currentClassList, setCurrentClassList] = useState(null)
  const [selectedOption, setSelectedOption] = useState('popular')
  const [playerInstance, setPlayerInstance] = useState(null)
  const [isLeftSidebar, setIsLeftSidebar] = useState(true)
  const [staticModelWithAnimation, setStaticModelWithAnimation] = useState(null)

  useEffect(() => {
    const handleResize = () => setIsLeftSidebar(!window.matchMedia('(max-width: 1400px)').matches)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleMouseUp = () => {
      if (window.player?.isDragging) window.player.onDragEnd()
    }
    window.addEventListener('mouseup', handleMouseUp)
    return () => window.removeEventListener('mouseup', handleMouseUp)
  }, [])

  return (
    <div className='app-container'>
      <section className={`home-hero ${isLeftSidebar ? 'flex-row' : 'flex-column'}`}>
        <LeftSidebar
          itemClicked={itemClicked}
          setItemClicked={setItemClicked}
          isLeftSidebar={isLeftSidebar}
          activePlayer='Player'
          playerInstance={playerInstance}
          currentClassList={currentClassList}
          setCurrentClassList={setCurrentClassList}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          brandInstance={brand}
          brandInstanceOptions={brand}
          brandInstanceStaticFramesNumberOfBatches={1}
          brandInstanceConfiguratorTypes={[configuratorType]}
          brandInstanceConfiguratorType={configuratorType}
          setBrandInstanceConfiguratorType={() => {}}
          collection={null}
          setCollection={() => {}}
          setSearchParams={() => {}}
          handleAddParam={() => {}}
          additionalOptionsCollectionFilter={null}
          setStaticModelWithAnimation={setStaticModelWithAnimation}
          playerRefCurrent={playerRef.current}
        />

        <div className='model-section'>
          <div id='loading-screen' className='flex-column'>
            <div aria-busy='true' id='loading-screen-img'>
              <div className='loader-container'>
                <div className='container'>
                  <div className='composition'>
                    <div className='dot-orbit orbit'>
                      <div className='full dot'></div>
                      <div className='ring'></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <JolaPlayer ref={playerRef} options={playerOptions} isCGIPlayerActive={true} />
        </div>
      </section>
    </div>
  )
}

export default App

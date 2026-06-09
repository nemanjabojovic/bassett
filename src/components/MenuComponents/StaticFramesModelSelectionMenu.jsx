import React, { useState, useEffect } from 'react'
import StaticFramesDropdownMenu from '../StaticFramesDropdownMenu'
import MenuCard from '../MenuCard'

const StaticFramesModelSelectionMenu = ({
  data,
  activeIcon,
  itemClicked,
  setItemClicked,
  isLeftSidebar,
  currentClassList,
  setCurrentClassList,
  playerInstance,
  modelWithNails,
  setModelWithNails,
  brandInstanceConfiguratorType,
  modelUpholsteryFilter,
  setModelUpholsteryFilter,
  handleAddParam,
  setStaticModelWithAnimation,
  playerRefCurrent,
  setAvailableApplicationAreas,
}) => {
  const { modelsData } = data
  const [filteredItems, setFilteredItems] = useState(modelsData)

  useEffect(() => {
    setFilteredItems(modelsData)
  }, [modelsData])

  useEffect(() => {
    if (modelUpholsteryFilter === null && playerInstance) {
      setModelUpholsteryFilter(modelsData[0].upholsteryFilter)
      setAvailableApplicationAreas(modelsData[0].applicationAreas)
    }
  }, [modelsData, setModelUpholsteryFilter, modelUpholsteryFilter, playerInstance, setAvailableApplicationAreas])

  const handleDropdownSelect = (selected) => setFilteredItems(selected)
  const handleDropdownInput = (selected) => setFilteredItems(selected)

  return (
    <section className={isLeftSidebar ? 'leftside-bar-menu' : 'bottomside-bar-menu'}>
      <div className='content-wrapper'>
        <h1 className={!isLeftSidebar ? 'display-none' : null}>Select Model</h1>
        <p>
          Selected Model:{' '}
          <span>{itemClicked ? itemClicked.name : modelsData[0].name}</span>
        </p>
        <div className={`${isLeftSidebar ? 'column' : 'reverse-column'}`}>
          <div className='leftsidebar-input'>
            <StaticFramesDropdownMenu
              activeIcon={activeIcon}
              items={modelsData}
              onSelect={handleDropdownSelect}
              onInput={handleDropdownInput}
              isLeftSidebar={isLeftSidebar}
            />
          </div>
        </div>
        <MenuCard
          items={filteredItems}
          itemClicked={itemClicked}
          setItemClicked={setItemClicked}
          isLeftSidebar={isLeftSidebar}
          selectedOption='Batch 1'
          currentClassList={currentClassList}
          setCurrentClassList={setCurrentClassList}
          playerInstance={playerInstance}
          modelWithNails={modelWithNails}
          setModelWithNails={setModelWithNails}
          modelUpholsteryFilter={modelUpholsteryFilter}
          setModelUpholsteryFilter={setModelUpholsteryFilter}
          handleAddParam={handleAddParam}
          setStaticModelWithAnimation={setStaticModelWithAnimation}
          playerRefCurrent={playerRefCurrent}
          setAvailableApplicationAreas={setAvailableApplicationAreas}
        />
      </div>
    </section>
  )
}

export default StaticFramesModelSelectionMenu

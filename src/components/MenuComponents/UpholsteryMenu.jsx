import React, { useEffect, useMemo, useState } from "react";
import DropdownMenu from "../DropdownMenu";
import UpholsteryMenuCard from "../UpholsteryMenuCard";

const UpholsteryMenu = ({
  data,
  activeIcon,
  itemClicked,
  setItemClicked,
  isLeftSidebar,
  currentClassList,
  setCurrentClassList,
  brandInstance,
  modelUpholsteryFilter,
  playerRefCurrent,
}) => {
  const { leathers, fabrics } = data;

  const allTextures = useMemo(() => {
    const seen = new Set()
    return [...fabrics, ...leathers].filter((t) => {
      if (seen.has(t.sku)) return false
      seen.add(t.sku)
      return true
    })
  }, [fabrics, leathers]);

  const [modelTextureSKUs, setModelTextureSKUs] = useState(
    () => itemClicked?.textures || []
  )

  useEffect(() => {
    if (itemClicked?.textures) {
      setModelTextureSKUs(itemClicked.textures)
    }
  }, [itemClicked])

  const modelTextures = useMemo(() => {
    if (!modelTextureSKUs.length) return allTextures
    return allTextures.filter((t) => modelTextureSKUs.includes(t.sku))
  }, [modelTextureSKUs, allTextures])

  const [filteredItems, setFilteredItems] = useState(modelTextures)

  useEffect(() => {
    setFilteredItems(modelTextures)
  }, [modelTextures])

  const handleDropdownSelect = (selected) => {
    setFilteredItems(selected)
  }

  return (
    <section
      className={isLeftSidebar ? "leftside-bar-menu" : "bottomside-bar-menu"}
    >
      <div className='content-wrapper'>
        <h1 className={!isLeftSidebar ? "display-none" : null}>
          Select Upholstery
        </h1>
        <div className={`${isLeftSidebar ? "column" : "reverse-column"}`}>
          <div className='leftsidebar-input'>
            <DropdownMenu
              activeIcon={activeIcon}
              items={modelTextures}
              onSelect={handleDropdownSelect}
            />
          </div>
        </div>
        <UpholsteryMenuCard
          items={filteredItems}
          itemClicked={itemClicked}
          setItemClicked={setItemClicked}
          isLeftSidebar={isLeftSidebar}
          selectedOption="texture"
          setCurrentClassList={setCurrentClassList}
          brandInstance={brandInstance}
          playerRefCurrent={playerRefCurrent}
        />
      </div>
    </section>
  );
};

export default UpholsteryMenu;

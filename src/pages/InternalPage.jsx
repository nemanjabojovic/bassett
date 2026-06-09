import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import InternalViewerPlayer from "../components/InternalViewer";
import AssetValidator from "../components/AssetValidator/AssetValidator";
import backImage from "../assets/icons/arrow-back.png";
import jolaLogo from "../assets/icons/jolaLogo.svg";

export default function InternalPage() {
  const navigate = useNavigate();
  const [selectedConfigurator, setSelectedConfigurator] = useState(null);
  const [isPlayerEnabled, setIsPlayerEnabled] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const hadActiveViewerRef = useRef(false);

  const handleBack = () => {
    setSelectedConfigurator(null);
    setIsPlayerEnabled(false);
    setSearchParams({});
  };

  const options = useMemo(
    () => [
      {
        name: "Covers and Finishes - Client",
        type: "covers-and-finishes-client",
        playerKey: "covers-and-finishes",
      },
      {
        name: "Covers and Finishes",
        type: "covers-and-finishes",
        playerKey: "covers-and-finishes",
      },
      {
        name: "Model Viewer",
        type: "model-viewer",
        playerKey: "model-viewer",
      },
      {
        name: "Asset Validator",
        type: "asset-validator",
        playerKey: null,
      },
    ],
    [],
  );

  useEffect(() => {
    const typeParam = searchParams.get("type");

    if (!typeParam) {
      if (hadActiveViewerRef.current) {
        hadActiveViewerRef.current = false;
        window.location.reload();
        return;
      }

      setSelectedConfigurator(null);
      setIsPlayerEnabled(false);
      return;
    }

    const matchedOption = options.find((option) => option.type === typeParam);

    if (matchedOption) {
      hadActiveViewerRef.current = true;
      setSelectedConfigurator(matchedOption);
      setIsPlayerEnabled(true);
      return;
    }

    setSelectedConfigurator(null);
    setIsPlayerEnabled(false);
  }, [searchParams, options]);

  const handleSelect = (option) => {
    if (option) {
      setSelectedConfigurator(option);
      setIsPlayerEnabled(true);

      const newParams = new URLSearchParams();
      newParams.set("type", option.type);
      setSearchParams(newParams);
    } else {
      console.log("selected configurator not initialized", option);
    }
  };

  if (selectedConfigurator?.type === "asset-validator") {
    return (
      <div className='landing-page internal-landing internal-landing--validator'>
        <div className='iv-nav-header validator'>
          <img
            src={jolaLogo}
            alt='jola'
            className='jolaLogo'
            onClick={() => navigate("/")}
          />
          <img
            src={backImage}
            alt='back'
            className='category-back-icon'
            onClick={handleBack}
          />
        </div>
        <h1 className='landing-title'>Asset Validator</h1>
        <p className='landing-description'>Validate assets for completeness</p>
        <AssetValidator />
        <p className='landing-description'>Powered by Jola</p>
      </div>
    );
  }

  if (selectedConfigurator) {
    return (
      <div
        className='internal-landing'
        style={{ width: "100%", height: "100dvh" }}
      >
        <InternalViewerPlayer
          type={selectedConfigurator.type}
          playerKey={selectedConfigurator.playerKey}
          enabled={isPlayerEnabled}
          onBack={handleBack}
        />
      </div>
    );
  }

  return (
    <div className='landing-page internal-landing'>
      <h1 className='landing-title'>Internal Viewer</h1>
      <p className='landing-description'>
        Pick a configurator type to continue
      </p>
      <div className='categories'>
        <div className='category category-back' onClick={() => navigate("/")}>
          <img className='category-back-icon' alt='back-icon' src={backImage} />
          <div className='category-icon'>Back to Home</div>
        </div>
        {options.map((label) => (
          <div
            key={label.name}
            className='category'
            onClick={() => handleSelect(label)}
          >
            <div className='category-icon'>{label.name}</div>
          </div>
        ))}
      </div>
      <p className='landing-description'>Powered by Jola</p>
    </div>
  );
}

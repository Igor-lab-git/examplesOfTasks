"use client";

interface IOverlayContextMenu {
  isOpenMenu: boolean;
  className: string;
  onClose: () => void;
}

const OverlayContextMenu = ({ isOpenMenu, className, onClose }: IOverlayContextMenu) => {
  return (
    <>
      {isOpenMenu && <div className={className} onClick={onClose} />}
    </>
  )
};

export default OverlayContextMenu;

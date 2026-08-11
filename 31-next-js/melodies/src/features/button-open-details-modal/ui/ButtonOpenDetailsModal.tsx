"use client";
import {  openModal } from "@/store/reducers/modalDetailSslice";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";

interface IButtonOpenDetailsModal{
  trackId: string;
  isContextMenu: boolean;
  label: string;
  icon: string
  stylePopupButton: string;
  handleCloseOverlay: () => void;
};

const ButtonOpenDetailsModal = ({
  trackId,
  isContextMenu,
  label,
  icon,
  stylePopupButton,
  handleCloseOverlay,
}: IButtonOpenDetailsModal) => {
  const dispatch = useDispatch();
  
  const handleOpenMenu = () => {
    if(trackId) {
      dispatch(openModal({entityId: trackId, entityType: "track"}));
    };
    handleCloseOverlay();
  };


  return (
    <button
      className={`${stylePopupButton}`}
      type={"button"}
      title={"open trackEmpty details"}
      aria-label="open track details"
      onClick={handleOpenMenu}>
      <Image src={icon} width={25} height={25} alt="icon-button" />
      {label}
    </button>
  )
};

export default ButtonOpenDetailsModal;

"use client";
import Image from "next/image";
import {openModal} from "@/shared/lib/store/reducers/modalDetailSlice";
import {useAppDispatch} from "@/shared/lib/store/hooks/hooks";
import {BaseButton} from "@/shared";

interface IButtonOpenDetailsModal{
  trackId: string;
  isContextMenu: boolean;
  label: string;
  icon: string
  stylePopupButton: string;
  handleCloseOverlay: () => void;
}

const ButtonOpenTrackPopup = ({
  trackId,
  label,
  icon,
  stylePopupButton,
  handleCloseOverlay,
}: IButtonOpenDetailsModal) => {
  const dispatch = useAppDispatch();
  
  const handleOpenMenu = () => {
    if(trackId) {
      dispatch(openModal({entityId: trackId, entityType: "track"}));
    }
    handleCloseOverlay();
  };


  return (
      <BaseButton
          className={`${stylePopupButton}`}
          type={"button"}
          title={"open trackEmpty details"}
          ariaLabel="open track details"
          onClick={handleOpenMenu}>
        <Image src={icon} width={25} height={25} alt="icon-button" />
        {label}
      </BaseButton>
  )
};

export default ButtonOpenTrackPopup;

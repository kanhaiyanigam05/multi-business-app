import {createPortal} from "react-dom";

const ModalWrapper = ({children, ...props}) => {
    return createPortal(
        <div {...props} className={'fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm transition-all duration-300'}>
            {children}
        </div>,
        document.getElementById('modals-root')
    );
}
export default ModalWrapper;
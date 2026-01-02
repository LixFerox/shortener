import Qr from 'qrcode'
import { useEffect, useState } from 'react';

interface QRCodeProps {
    value: string;
    background?: string;
    foreground?: string;
    size?: "L" | "M" | "Q" | "H";
}

const generateQR = async (value: string, background?: string, foreground?: string, size?: "L" | "M" | "Q" | "H") => {
    try {
        return await Qr.toDataURL(value, {
            errorCorrectionLevel: size || 'M',
            color: {
                light: background || '#FFFFFF',
                dark: foreground || '#000000',
            }
        });
    }
    catch (_) {
        return '';
    }
}

export function QRCode(props: QRCodeProps) {
    const [dataUrl, setDataUrl] = useState<string>('');

    useEffect(() => {
        generateQR(props.value, props.background, props.foreground, props.size).then(setDataUrl);
    }, [props.value, props.background, props.foreground, props.size]);

    if (!dataUrl) return null

    return (
        <img src={dataUrl} alt="QR Code" />
    )
}
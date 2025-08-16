import { Helmet } from 'react-helmet-async';
import CertificateView from '../certform/certificate-view';



// ----------------------------------------------------------------------

export default function CertificatePage() {
    return (
        <>
            <Helmet>
                <title> Certificate </title>
            </Helmet>

            <CertificateView />
        </>
    );
}
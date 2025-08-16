import { Helmet } from 'react-helmet-async';


import { BatchDetails } from '../sections/batch/index';




// ----------------------------------------------------------------------

export default function BatchesPage() {
  return (
    <>
      <Helmet>
        <title> Batches | Details </title>
      </Helmet>

      <BatchDetails/>
    </>
  );
}

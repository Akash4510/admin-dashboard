import { db } from '@/lib/db';
import BillboardForm from '../[billboardId]/components/billboard-form';

const CreateNewBillboard = () => {
  return <BillboardForm initialData={null} />;
};

export default CreateNewBillboard;

import { motion } from 'motion/react';
import { Outlet } from 'react-router';
import { defaultLayoutConfig } from './config/default-layout.config';
import DefaultLayout from './layout/default-layout';

/** The layout around every page. The content fades in once, on the first load; page changes are view transitions (usePageNavigate). */
export function Root() {
  return (
    <DefaultLayout layoutProps={defaultLayoutConfig}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={'w-100'}>
        <Outlet />
      </motion.div>
    </DefaultLayout>
  );
}

export default Root;

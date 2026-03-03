import { motion } from 'framer-motion';

export function Loader() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex items-center gap-3 px-4 py-3"
    >
      <div className="loader-dual-ring" />
      <span className="text-sm text-grey-text font-medium">Thinking...</span>
    </motion.div>
  );
}

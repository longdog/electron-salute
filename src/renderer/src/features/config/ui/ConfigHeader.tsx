import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ConfigFormModal } from './ConfigFormModal';
import { Settings } from 'lucide-react';

export const ConfigHeader = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="flex items-center gap-4">
      <ConfigFormModal open={isModalOpen} onOpenChange={setIsModalOpen}>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>
      </ConfigFormModal>
    </div>
  );
};

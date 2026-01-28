import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ConfigForm } from './ConfigForm';
import { useConfigForm } from '../api/useConfigForm';

interface ConfigFormModalProps {
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CONFIG_FORM_ID = 'config-form';

export function ConfigFormModal({
  children,
  open,
  onOpenChange,
}: ConfigFormModalProps) {
  const { submit, reset, control } = useConfigForm(() => onOpenChange(false));
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Конфигурация</DialogTitle>
          <DialogDescription>
            Укажите свои данные для интеграции со сторонними сервисами.
          </DialogDescription>
        </DialogHeader>
        <ConfigForm id={CONFIG_FORM_ID} control={control} />
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline" onClick={() => reset()}>
              Отмена
            </Button>
          </DialogClose>
          <Button type="submit" form={CONFIG_FORM_ID} onClick={submit}>
            Сохранить
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

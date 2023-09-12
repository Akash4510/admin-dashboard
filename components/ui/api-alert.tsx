'use client';

import { Copy, Server } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './alert';
import { Badge, BadgeProps } from './badge';
import { Button } from './button';
import { toast } from '@/hooks/use-toast';

interface ApiAlertProps {
  title: string;
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  url: string;
  variant: 'public' | 'admin';
}

const textMap: Record<ApiAlertProps['variant'], string> = {
  public: 'Public',
  admin: 'Admin',
};

const variantMap: Record<ApiAlertProps['variant'], BadgeProps['variant']> = {
  public: 'secondary',
  admin: 'destructive',
};

const ApiAlert = ({
  title,
  method,
  url,
  variant = 'public',
}: ApiAlertProps) => {
  const onCopy = () => {
    navigator.clipboard.writeText(url);
    toast({
      variant: 'success',
      description: 'API route copied to the clipboard',
    });
  };

  return (
    <Alert>
      <Server className="h-4 w-4 mt-1" />
      <AlertTitle className="flex items-center gap-x-2">
        <p className="uppercase text-[0.9rem] text-zinc-500">{title}</p>
        <Badge
          variant="secondary"
          className="rounded-sm text-sm bg-slate-200 hover:bg-slate-200"
        >
          {method}
        </Badge>
        <Badge variant={variantMap[variant]}>{textMap[variant]}</Badge>
      </AlertTitle>
      <AlertDescription className="mt-2 flex items-center justify-between">
        <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">
          {url}
        </code>
        <Button variant="outline" size="icon" onClick={() => onCopy()}>
          <Copy className="h-4 w-4" />
        </Button>
      </AlertDescription>
    </Alert>
  );
};

export default ApiAlert;

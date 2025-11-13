import { FC, ReactNode } from 'react';

export enum AppID {
  DASHBOARD = 'dashboard',
  TODO_LIST = 'todo_list',
  STASH = 'stash',
}

export interface App {
  id: AppID;
  name: string;
  icon: ReactNode;
  component?: FC;
  href?: string;
}
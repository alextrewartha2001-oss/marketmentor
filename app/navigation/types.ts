import type { NavigatorScreenParams } from '@react-navigation/native';

export type HomeStackParamList = {
  Library: undefined;
  StrategyDetail: { strategyId: string };
};

export type RootTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList> | undefined;
  QuizTab: { strategyId?: string } | undefined;
  SettingsTab: undefined;
};

// Registers our param lists globally so useNavigation() is typed everywhere.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends RootTabParamList {}
  }
}

import { EData } from "../db/home-data";
import { Exercise } from "../db/practice";
import Learning from "../screens/detail/Learning";

export type RootStackParams = {
  OnBoard: undefined;
  TabNavigation: undefined;
  QuizzResult: undefined;
  QuizzScreen: undefined;
  PracticeDetail: {
    index: number;
  } & Exercise;
  Detail: undefined;
  Learning: {
    videoUrl: string;
  };
  DetailCommon: { id: number; dataType: EData };
  PuzzleScreen: { id: number };
  PythonRunner: undefined;
};

export type BottomTabsParams = {
  Home: undefined;
  Quizz: undefined;
  Practice: undefined;
  Coding: undefined;
};

export type BottomRootParams = BottomTabsParams & RootStackParams;

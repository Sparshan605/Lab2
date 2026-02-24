import React from "react";
import ToDoList from "./ToDoList";
import ToDoForm from "./ToDoForm";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView> 
      <ScrollView>
        <ToDoList />
      </ScrollView>
      <ToDoForm />
    </SafeAreaView>
  );
}

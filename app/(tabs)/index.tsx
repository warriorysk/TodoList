import { createHomeStyles } from "@/assets/styles/home.styles";
import Header from "@/components/Header";
import LoadingSpinner from "@/components/LoadingSpinner";
import TodoInput from "@/components/TodoInput";
import { api } from "@/convex/_generated/api";
import { Doc, Id } from "@/convex/_generated/dataModel";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { Alert, FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Todo = Doc<"todos">
export default function Index() {
  const {toggleDarkMode,colors} = useTheme()
  const styles = createHomeStyles(colors);
  const todos = useQuery(api.todos.getTodos);
  console.log(todos);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const addTodo = useMutation(api.todos.addTodo)
  const clearAllTodos = useMutation(api.todos.clearAllTodos)
  const isLoading= todos ===undefined;
  if(isLoading) return <LoadingSpinner/>
  const handleToggleTodo = async (id: Id<"todos">)=>{
    try{
      await toggleTodo({id})
    }catch(error){
      Alert.alert("Error","Failed to toggle todo")

    }
  }

  const renderTodoItem = ({item}:{item:Todo}) =>{
    return (
      <View  style={styles.todoItemWrapper}>
        <LinearGradient
          colors={colors.gradients.surface}
          style={styles.todoItem}
          start={{x:0,y:0}}
          end={{x:1,y:1}}

          >
            <TouchableOpacity 
            style={styles.checkbox}
            activeOpacity={0.7}
            onPress={()=>{handleToggleTodo(item._id)}}
            >
              <LinearGradient
                colors={item.isCompleted ? colors.gradients.success : colors.gradients.muted}
                style={[
                  styles.checkboxInner,
                  {borderColor: item.isCompleted ? "transparent" : colors.border},
                ]}
                >
                  
                  {item.isCompleted && <Ionicons name="checkmark" size={18} color="#fff"/>}
              </LinearGradient>

            </TouchableOpacity>

            <View style={styles.todoTextContainer}>
              <Text
                style={[
                  styles.todoText,
                  item.isCompleted && {
                    textDecorationLine: "line-through",
                    color: colors.textMuted,
                    opacity: 0.6,
                  },
                ]}
              >
                {item.text}
              </Text>
            </View>

          </LinearGradient>

      </View>
    )
  }



  return (

    <LinearGradient colors={colors.gradients.background} style={styles.container}>
      <StatusBar barStyle={colors.statusBarStyle}/>
    <SafeAreaView
      style={styles.safeArea}
    >
     <Header/>
     <TodoInput/>
     <FlatList  
        data={todos}
        renderItem={renderTodoItem}
        keyExtractor={(item)=>(item._id)}
        style={styles.todoList}
        contentContainerStyle={styles.todoListContent}
     />
    </SafeAreaView>
    </LinearGradient>
  );
}

const createStyles = (colors:ColorScheme) => {
   const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems:"center",
    backgroundColor: colors.bg
  },
  content:{
    fontSize:10,
    fontWeight:700,
    color:"#ffd1d1ff",
    fontStyle:"italic"
  }
})
return styles;
}
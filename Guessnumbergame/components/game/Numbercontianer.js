import { View,Text, StyleSheet } from "react-native";
function Numbercontianer({children}){
    return(
        <View style = {styles.container}>
        <Text style  = {styles.numberText}>
            {children}
        </Text>
    </View>
    );

}
export default Numbercontianer;
 
const styles= StyleSheet.create({
    container:{
        borderWidth:4,
        borderColor:'#ddb52f',
        padding:24,
        borderRadius:8,
        margin:24,
        alignItems:'center',
        justifyContent:'center'
    
    },
    numberText:{
        color:'#ddb52f',
        fontWeight:'bold'

    }
});
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function PageNotFound() {
  return (
    <View style={styles.conteiner}>
      <Text style={styles.text}>This Page Not Exist!!!</Text>
      <Text style={styles.text}>⚠️⚠️⚠️⚠️⚠️⚠️</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    conteiner: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#222222',
    },
    text: {
        color: '#fff',
        fontSize: 34,
        fontWeight: 'bold',
    },
})
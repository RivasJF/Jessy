import Container from '@/components/Conteiner'
import React from 'react'
import { StyleSheet, Text } from 'react-native'


export default function Register() {
  return (
    <Container>
      <Text style={styles.text}>Register Page</Text>
    </Container>
  )
}

const styles = StyleSheet.create({
  text: {
    fontSize: 34,
    fontWeight: 'bold',
  }
})
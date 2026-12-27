import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

const BASEPATH = '/scar-javier-l-pez'

export function getRouter() {
  return createTanStackRouter({
    routeTree,
    basepath: BASEPATH,
    // ...resto de las opciones que ya tengas
  })
}   

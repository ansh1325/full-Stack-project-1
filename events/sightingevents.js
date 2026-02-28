import { EventEmitter } from 'node:events'
import { createalert } from '../utils/createalert.js'

export const sightingevent= new EventEmitter()
sightingevent.on('sighting-added',createalert)
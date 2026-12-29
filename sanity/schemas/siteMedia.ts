import {defineType, defineField} from 'sanity'
export default defineType({
  name: 'siteMedia', title: 'Site Media (photos/videos)', type: 'document',
  fields: [
    defineField({name:'title',title:'Title',type:'string',validation:R=>R.required()}),
    defineField({name:'key',title:'Key (e.g. gallery-industrial-rooftop)',type:'slug',options:{source:'title'},validation:R=>R.required()}),
    defineField({name:'category',title:'Category',type:'string',options:{list:['gallery','hero','services','products','projects','team']}}),
    defineField({name:'image',title:'Image',type:'image',options:{hotspot:true},fields:[{name:'alt',type:'string',title:'Alt text',validation:(R:any)=>R.required()}]}),
    defineField({name:'video',title:'Video file',type:'file',options:{accept:'video/*'}}),
    defineField({name:'isDemo',title:'Demo / placeholder media',type:'boolean',initialValue:false,description:'Keep ON for demo media; UI shows DEMO badge until real media replaces it.'}),
  ],
})

export const commands = ['help','status','run','memory','audit','clear'];
export const parse = input => {
  const value = input.trim().toLowerCase();
  return commands.includes(value) ? value : null;
};
export const boot = [
  ['OK','NEXUS CONSOLE / release 0.2'],
  ['OK','React interface initialized'],
  ['OK','Command allowlist loaded'],
  ['SAFE','No shell / no external actions'],
  ['INFO','Type help or choose a command.']
];
export const fixture = {
 schema:'nexus.demo.v1', mode:'offline_fixture', validated:true, external_actions:0, review_required:true,
 events:[
  {stage:'PLAN',status:'done',detail:'Prepared fictional support response.'},
  {stage:'CRITIC',status:'repair',detail:'Missing evidence and human review.'},
  {stage:'REPAIR',status:'done',detail:'Added review gate and fixture evidence.'},
  {stage:'VALIDATE',status:'pass',detail:'No external action; evidence and review present.'}
 ],
 memory:[{key:'current',tier:'hot',text:'Demo ticket awaiting review'},{key:'summary',tier:'warm',text:'Missing evidence and approval'},{key:'history',tier:'cold',text:'Historical reference: December 2025'}],
 digest:null
};

import { zodResolver } from '@hookform/resolvers/zod';
import * as zod from 'zod'

export const loginScheme= zod.object({
   
    email:zod.string().nonempty('this field is required').email('not valid email'),
    password:zod.string().nonempty('this field is required').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/),
})

 export type loginSchemamValidation= zod.infer<typeof loginScheme>
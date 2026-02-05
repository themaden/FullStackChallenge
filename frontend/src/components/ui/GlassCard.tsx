'use client';

import { cn } from '@/src/lib/utils';
import { motion, HTMLMotionProps, TargetAndTransition } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<'div'> {
    children: React.ReactNode;
    className?: string;
    gradient?: boolean;
    hover?: TargetAndTransition;
}

export default function GlassCard({ children, className, gradient = false, hover, ...props }: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={hover}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={cn(
                'glass rounded-2xl overflow-hidden',
                gradient && 'bg-gradient-to-br from-white/10 to-white/5',
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
}

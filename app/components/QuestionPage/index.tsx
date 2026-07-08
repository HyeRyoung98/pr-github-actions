"use client";

import { motion } from "motion/react";
import { small } from "motion/react-client";

interface QuestionPageProps {
    question: {
        question: string;
        options: string[];
    };
    onAnswer: (answer: string) => void;
}

export default function QuestionPage({
    question,
    onAnswer,
}: QuestionPageProps) {
    return (
        <div className="w-full max-w-2xl px-4">
            <motion.h2
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="mb-8 text-center text-2xl font-bold">
                {question.question}
            </motion.h2>
            <div className="space-y-4">
                {question.options.map((option, index) => (
                    <motion.button
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ delay: 0.1 * index }}
                        onClick={() => onAnswer(option)}

                        className="w-full rounded-lg bg-white p-4 text-left shadow"
                    >
                        {option}
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
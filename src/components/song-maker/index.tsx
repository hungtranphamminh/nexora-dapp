import song from '@/images/deploy/song.svg';
import { SongMakerService } from '@/services/song-maker';
import { SongByTaskId, SongMaker } from '@/types/song-maker';
import { triggerToast } from '@/utils/trigger-toast';
import { useEffect, useState } from 'react';
import HeadComponent from '../scan-dapps/common/head';
import { Textarea } from '../ui/textarea';
import Image from 'next/image';
const SongMakerApp = () => {

    const [prompt, setPrompt] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [audio, setAudio] = useState<string[]>([]);

    const createMusic = async (): Promise<SongMaker | undefined> => {
        try {
            if (!prompt) return;
            const result = await SongMakerService.createSong(prompt);
            return result.data;
        } catch (e) {
            console.log('---error in createMusic', e);
            throw new Error('Error creating music')
        }
    }

    const getMusicByTaskId = async (taskId: string) => {
        try {
            if (!taskId) return;
            const result = await SongMakerService.getSongByTaskId(taskId);
            return result.data;
        } catch (e) {
            console.log('---error in get music by taskId', e);
            throw new Error('Error get music')
        }
    }

    const processCreateAudioMusic = async () => {
        try {

            setIsProcessing(true)

            const musicRecord = await createMusic();
            if (!musicRecord) {
                setIsProcessing(false);
                return;
            };
            const result: SongByTaskId = await getMusicByTaskId(musicRecord.task_id);
            console.log('---resusing music', result)
            if (!result) {
                setIsProcessing(false);
                return;
            }

            if (!result.output_data) {
                const outPut = await handleRetryGetSongByTaskId(musicRecord.task_id);
                if (outPut && outPut.output_data && outPut.output_data.data) {
                    setAudio(outPut.output_data.data.map((item) => item.audio_url))
                    setIsProcessing(false);
                }
            }
            return;
        } catch (e) {
            setIsProcessing(false);
            triggerToast('error', 'Create audio music failed')
            console.log('error in processing audio music')
        }
    }

    useEffect(() => {
        if (!prompt) {
            setAudio([])
        }
    }, [prompt])

    const handleRetryGetSongByTaskId = async (task_id: string): Promise<SongByTaskId | null> => {
        try {
            let count = 0;
            while (count <= 40) {
                const result = await getMusicByTaskId(task_id);
                if (result?.output_data && result.output_data.msg !== 'Running... ') {
                    return result;
                }
                count++;
                await new Promise(resolve => setTimeout(resolve, 5000));  // Delay between retries
            }
            console.error('Max retry attempts reached for task_id:', task_id);
            return null;
        } catch (err: any) {
            console.log('err retry');
            throw new Error(err.message)
        }
    }

    return (
        <div className='pb-10 lg:pb-0'>
            <HeadComponent icon={song} title='Song Maker' />
            <section className='px-4 lg:px-0'>
                <div className='bg-[#fff] w-full flex-col my-auto flex justify-center items-center lg:w-[896px] relative h-[500px] overflow-y-scroll mx-auto border border-[#D8D8D8] rounded-2xl lg:mt-10 p-5'>
                    <div className='flex flex-col items-center justify-center'>
                        <Image src={song} alt='song' width={100} height={100} />
                        <h1 className='text-[#1B1B1B] font-semibold text-4xl'>Song Maker</h1>
                        <p className='text-[#666666] text-sm font-semibold'>Turn your words into music magic! Make a song in seconds !</p>
                    </div>
                    <form className='my-6 w-full'>
                        <div
                            className="h-[112px] rounded-3xl w-full bg-white border border-[#EAEAEA] shadow-[0px_11px_16px_0px_rgba(0,0,0,0.06)]"
                        >

                            <Textarea
                                placeholder="Song Description"
                                // value={input}
                                onChange={(e) => setPrompt(e.target.value)}
                                className="relative inline-flex min-h-[101px] resize-none appearance-none items-start justify-start gap-4 border-none bg-transparent p-6 pr-12 font-inter text-base font-normal leading-normal placeholder-[#aeaeae]"
                            />

                        </div>
                    </form>
                    <button
                        disabled={!prompt || isProcessing}
                        onClick={processCreateAudioMusic} className={`rounded-xl mx-auto
                            hover:shadow-[0px_1px_2px_0px_rgba(9,9,11,0.20),0px_0.75px_0px_0px_rgba(255,255,255,0.20)_inset]
                            hover:scale-105 transition-all
                        shadow-[0px_1px_2px_0px_rgba(9,9,11,0.20),0px_0.75px_0px_0px_rgba(255,255,255,0.20)_inset]
                        w-fit block py-4 px-12 bg-[linear-gradient(153deg,#4DD8FF_0%,#006AFF_83.33%)] p-[3px] ${!prompt || isProcessing && 'opacity-50'}`}>
                        <div className={`w-full font-semibold flex justify-center items-center text-white`}>
                            {isProcessing ? "Creating..." : "Create"}
                        </div>
                    </button>
                    <div className='mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 justify-self-center'>
                        {audio.map((item: string, index: number) => {
                            return <audio key={index} controls >
                                <source src={item} type="audio/mpeg" />
                            </audio>
                        })}
                    </div>


                </div>
            </section>

        </div>
    )
}

export default SongMakerApp
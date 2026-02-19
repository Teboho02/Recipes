import React, { useState } from 'react';
import type { RadioChangeEvent, TabsProps } from 'antd';
import Images from '../image';
import { Radio, Tabs } from 'antd';
import { useRecipeState } from '../../providers/imageProvider';
import InstructionList from '../list';
import Loader from '../loader';

const HomeTabs: React.FC<any> = () => {

    const [mode, setMode] = useState<TabsProps['tabPlacement']>('top');

    const { isPending} = useRecipeState();




    const { recipes } = useRecipeState();


    if (!recipes) {
        return (
            <>
                <h1>No recepis</h1>
            </>
        )
    }


    if(isPending){
        return(
                    <Loader/>

        )
    }

    console.log(recipes);


    const handleModeChange = (e: RadioChangeEvent) => {
        setMode(e.target.value);
    };

    return (
        <div>
            <Radio.Group onChange={handleModeChange} value={mode} style={{ marginBottom: 8 }}>
                <Radio.Button value="top">Horizontal</Radio.Button>
                <Radio.Button value="left">Vertical</Radio.Button>
            </Radio.Group>
            <Tabs
                defaultActiveKey="1"
                tabPlacement={mode}
                style={{ height: 1000 }}
                items={Array.from({ length: recipes.length }, (_, i) => {
                    const id = String(i);
                    return {
                        label: `${recipes[i].name}`,
                        key: id,
                        children: (
                            <>
                                {isPending && <Loader/> }

                                {!isPending && <Images url={recipes[i].image} /> }
                                                                <h1>Incredients</h1>

                                <InstructionList data={recipes[i].ingredients} />
                                


                                <h1>Cooking instructions</h1>
                                <InstructionList data={recipes[i].instructions} />


                            </>
                        ),
                    };
                })}
            />
        </div>
    );
};

export default HomeTabs;